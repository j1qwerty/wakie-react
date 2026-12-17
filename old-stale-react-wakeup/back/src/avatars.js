const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const AVATAR_DIR = process.env.WAKIE_AVATAR_DIR
  ? path.resolve(process.env.WAKIE_AVATAR_DIR)
  : path.join(__dirname, '..', 'avatars');
const MAX_AVATAR_BYTES = 8 * 1024 * 1024;
const inFlight = new Set();

function ensureAvatarDir() {
  fs.mkdirSync(AVATAR_DIR, { recursive: true });
}

function accountSlug(accountToken) {
  return crypto.createHash('sha256').update(String(accountToken || '')).digest('hex').slice(0, 16);
}

function safeSegment(value) {
  const s = String(value || '').replace(/[^a-zA-Z0-9._-]+/g, '_').slice(0, 96);
  return s && s !== '.' && s !== '..' ? s : '_';
}

function extensionFor(contentType, url) {
  const ct = String(contentType || '').toLowerCase();
  if (ct.includes('image/png')) return 'png';
  if (ct.includes('image/webp')) return 'webp';
  if (ct.includes('image/gif')) return 'gif';
  if (ct.includes('image/jpeg') || ct.includes('image/jpg')) return 'jpg';
  const match = String(url || '').match(/\.(png|jpe?g|webp|gif)(?:\?|#|$)/i);
  if (match) return match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  return 'jpg';
}

function safeAvatarAbsPath(relativePath) {
  const rel = String(relativePath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!rel || rel.split('/').some((part) => !part || part === '.' || part === '..')) return '';
  const root = path.resolve(AVATAR_DIR);
  const abs = path.resolve(root, rel);
  if (abs === root || !abs.startsWith(root + path.sep)) return '';
  return abs;
}

function localUrlFor(relativePath) {
  const rel = String(relativePath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!rel) return '';
  return `/api/avatar_files/${rel.split('/').map(encodeURIComponent).join('/')}`;
}

function errorMessage(err) {
  if (!err) return 'download_failed';
  if (err.name === 'TimeoutError' || err.name === 'AbortError') return 'timeout';
  return String(err.message || err).slice(0, 500);
}

async function downloadOne(db, row) {
  if (!row || !row.id || inFlight.has(row.id)) return false;
  if (!row.avatar_url || !/^https?:\/\//i.test(row.avatar_url)) {
    db.markAvatarDownloadFailed(row.id, 'invalid_avatar_url');
    return false;
  }

  inFlight.add(row.id);
  let absPath = '';
  try {
    ensureAvatarDir();
    const response = await fetch(row.avatar_url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
        'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
      },
      signal: AbortSignal.timeout(20000),
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const contentType = String(response.headers.get('content-type') || '').split(';')[0].trim().toLowerCase();
    const declaredLength = Number(response.headers.get('content-length') || 0);
    if (declaredLength > MAX_AVATAR_BYTES) {
      throw new Error(`image_too_large:${declaredLength}`);
    }
    const urlExt = String(row.avatar_url).match(/\.(png|jpe?g|webp|gif)(?:\?|#|$)/i);
    const isImageType = contentType.startsWith('image/');
    const isGenericBinary = contentType === 'application/octet-stream' && Boolean(urlExt);
    if (!isImageType && !isGenericBinary) {
      throw new Error(`not_an_image:${contentType || 'unknown'}`);
    }

    const buffer = Buffer.from(await response.arrayBuffer());
    if (!buffer.length) throw new Error('empty_image');
    if (buffer.length > MAX_AVATAR_BYTES) throw new Error(`image_too_large:${buffer.length}`);

    const ext = extensionFor(contentType, row.avatar_url);
    const relPath = [
      accountSlug(row.account_token),
      safeSegment(row.user_id),
      `${safeSegment(row.avatar_key)}.${ext}`,
    ].join('/');
    absPath = safeAvatarAbsPath(relPath);
    if (!absPath) throw new Error('invalid_file_path');

    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    const tmpPath = `${absPath}.${process.pid}.${Date.now()}.tmp`;
    fs.writeFileSync(tmpPath, buffer);
    fs.renameSync(tmpPath, absPath);

    const result = db.markAvatarDownloaded(row.id, {
      file_path: relPath,
      local_url: localUrlFor(relPath),
      content_type: contentType || 'image/jpeg',
      file_size: buffer.length,
      downloaded_at: new Date().toISOString(),
    });

    if (result && result.removed) {
      // Image data was cleared while this download was in flight.
      try { fs.unlinkSync(absPath); } catch (e) {}
      cleanupEmptyDirs(path.dirname(absPath));
      return false;
    }
    return true;
  } catch (err) {
    if (absPath) {
      try { fs.unlinkSync(absPath); } catch (e) {}
    }
    db.markAvatarDownloadFailed(row.id, errorMessage(err));
    return false;
  } finally {
    inFlight.delete(row.id);
  }
}

async function processPending(db, accountToken, batchSize = 6, concurrency = 3) {
  if (!db || !accountToken) return { processed: 0, downloaded: 0, failed: 0 };
  ensureAvatarDir();
  const rows = db.getPendingAvatarDownloads(accountToken, batchSize);
  if (!rows.length) return { processed: 0, downloaded: 0, failed: 0 };

  let downloaded = 0;
  let failed = 0;
  for (let i = 0; i < rows.length; i += concurrency) {
    const chunk = rows.slice(i, i + concurrency);
    const results = await Promise.all(chunk.map((row) => downloadOne(db, row)));
    for (const ok of results) {
      if (ok) downloaded++;
      else failed++;
    }
  }
  return { processed: rows.length, downloaded, failed };
}

function cleanupEmptyDirs(dir) {
  const root = path.resolve(AVATAR_DIR);
  let current = path.resolve(dir || '');
  if (current !== root && !current.startsWith(root + path.sep)) return;
  while (current.startsWith(root + path.sep)) {
    try {
      const entries = fs.readdirSync(current);
      if (entries.length > 0) break;
      fs.rmdirSync(current);
    } catch (e) {
      break;
    }
    current = path.dirname(current);
  }
}

function clearImageData(db, accountToken) {
  ensureAvatarDir();
  const result = db.clearAvatarImageData(accountToken);
  let deletedFiles = 0;
  let deletedBytes = 0;
  let failedFiles = 0;

  for (const file of (result.files || [])) {
    const abs = safeAvatarAbsPath(file.file_path);
    if (!abs) continue;
    try {
      if (!fs.existsSync(abs)) continue;
      const stat = fs.statSync(abs);
      fs.unlinkSync(abs);
      deletedFiles++;
      deletedBytes += stat.size || file.file_size || 0;
      cleanupEmptyDirs(path.dirname(abs));
    } catch (e) {
      failedFiles++;
    }
  }

  // Clean any empty account directories left behind.
  cleanupEmptyDirs(path.join(AVATAR_DIR, accountSlug(accountToken)));

  return {
    histories_deleted: result.histories_deleted || 0,
    kept_histories: result.kept_histories || 0,
    kept_users: result.kept_users || 0,
    users_cleared: result.users_cleared || 0,
    files_deleted: deletedFiles,
    bytes_freed: deletedBytes,
    files_failed: failedFiles,
  };
}

function deleteAccountFiles(accountToken) {
  if (!accountToken) return { deleted: false };
  const dir = path.join(AVATAR_DIR, accountSlug(accountToken));
  const root = path.resolve(AVATAR_DIR);
  const abs = path.resolve(dir);
  if (!abs.startsWith(root + path.sep)) return { deleted: false };
  try {
    if (!fs.existsSync(abs)) return { deleted: false };
    fs.rmSync(abs, { recursive: true, force: true });
    return { deleted: true };
  } catch (e) {
    return { deleted: false };
  }
}

module.exports = {
  AVATAR_DIR,
  ensureAvatarDir,
  accountSlug,
  localUrlFor,
  processPending,
  clearImageData,
  deleteAccountFiles,
};
