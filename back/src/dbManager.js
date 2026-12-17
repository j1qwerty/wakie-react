const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const BACK_DIR = path.resolve(__dirname, '..');
const PRIMARY_DB_PATH = path.join(BACK_DIR, 'wakie_tracker.db');
const DATABASES_DIR = path.join(BACK_DIR, 'databases');
const BACKUPS_DIR = path.join(BACK_DIR, 'backups');
const ACTIVE_DB_META = path.join(BACK_DIR, '.active_db.json');

const SQLITE_HEADER = Buffer.from('SQLite format 3\0', 'ascii');

function ensureStorageDirs() {
  fs.mkdirSync(DATABASES_DIR, { recursive: true });
  fs.mkdirSync(BACKUPS_DIR, { recursive: true });
}

function isValidSqliteBuffer(buf) {
  return Buffer.isBuffer(buf) && buf.length >= 100 && buf.subarray(0, 16).equals(SQLITE_HEADER);
}

function isValidSqliteFile(absPath) {
  try {
    const fd = fs.openSync(absPath, 'r');
    const head = Buffer.alloc(100);
    const bytesRead = fs.readSync(fd, head, 0, 100, 0);
    fs.closeSync(fd);
    return bytesRead === 100 && head.subarray(0, 16).equals(SQLITE_HEADER);
  } catch {
    return false;
  }
}

function safeName(raw, fallback = 'backup') {
  const cleaned = String(raw || '')
    .trim()
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9._-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 64);
  return cleaned || fallback;
}

function humanBytes(n) {
  if (!Number.isFinite(n) || n < 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let v = n;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u += 1;
  }
  return `${v >= 10 || u === 0 ? Math.round(v) : v.toFixed(1)} ${units[u]}`;
}

function walkDirStats(rootDir) {
  let files = 0;
  let bytes = 0;
  if (!rootDir || !fs.existsSync(rootDir)) return { files, bytes };
  const stack = [path.resolve(rootDir)];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.isFile()) {
        try {
          const st = fs.statSync(full);
          files += 1;
          bytes += st.size;
        } catch {
          /* ignore vanishing files */
        }
      }
    }
  }
  return { files, bytes };
}

function collectFilesRecursively(rootDir, prefix = '') {
  const out = [];
  if (!rootDir || !fs.existsSync(rootDir)) return out;
  const entries = fs.readdirSync(rootDir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(rootDir, entry.name);
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...collectFilesRecursively(full, rel));
    } else if (entry.isFile()) {
      out.push({ absPath: full, zipPath: rel.replace(/\\/g, '/') });
    }
  }
  return out;
}

function timestampSlug() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${pad(d.getSeconds())}`;
}

// ---- Pure Node ZIP writer & reader (deflate/store + CRC32, zero external packages) ----

function createZipBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(String(entry.name || '').replace(/\\/g, '/'), 'utf8');
    const data = Buffer.isBuffer(entry.data) ? entry.data : Buffer.from(entry.data || '');
    const crc = zlib.crc32(data) >>> 0;
    const compressed = entry.store ? data : zlib.deflateRawSync(data, { level: 6 });
    const method = entry.store ? 0 : 8;

    const lfh = Buffer.alloc(30);
    lfh.writeUInt32LE(0x04034b50, 0);
    lfh.writeUInt16LE(20, 4);
    lfh.writeUInt16LE(0x0800, 6); // UTF-8 filename flag
    lfh.writeUInt16LE(method, 8);
    lfh.writeUInt16LE(0, 10);
    lfh.writeUInt16LE(0, 12);
    lfh.writeUInt32LE(crc, 14);
    lfh.writeUInt32LE(compressed.length, 18);
    lfh.writeUInt32LE(data.length, 22);
    lfh.writeUInt16LE(nameBuf.length, 26);
    lfh.writeUInt16LE(0, 28);

    localParts.push(lfh, nameBuf, compressed);

    const cdh = Buffer.alloc(46);
    cdh.writeUInt32LE(0x02014b50, 0);
    cdh.writeUInt16LE(20, 4);
    cdh.writeUInt16LE(20, 6);
    cdh.writeUInt16LE(0x0800, 8);
    cdh.writeUInt16LE(method, 10);
    cdh.writeUInt16LE(0, 12);
    cdh.writeUInt16LE(0, 14);
    cdh.writeUInt32LE(crc, 16);
    cdh.writeUInt32LE(compressed.length, 20);
    cdh.writeUInt32LE(data.length, 24);
    cdh.writeUInt16LE(nameBuf.length, 28);
    cdh.writeUInt16LE(0, 30);
    cdh.writeUInt16LE(0, 32);
    cdh.writeUInt16LE(0, 34);
    cdh.writeUInt16LE(0, 36);
    cdh.writeUInt32LE(0, 38);
    cdh.writeUInt32LE(offset, 42);

    centralParts.push(cdh, nameBuf);
    offset += 30 + nameBuf.length + compressed.length;
  }

  const centralDir = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, centralDir, eocd]);
}

function readZipCentralEntries(buf, { headersOnly = false } = {}) {
  if (!Buffer.isBuffer(buf) || buf.length < 22) {
    throw new Error('Invalid ZIP buffer');
  }
  // Locate End of Central Directory (scan backwards from EOF, max 64KB comment)
  const minPos = Math.max(0, buf.length - 65557);
  let eocdOffset = -1;
  for (let i = buf.length - 22; i >= minPos; i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i;
      break;
    }
  }
  if (eocdOffset < 0) throw new Error('ZIP central directory not found');

  const totalEntries = buf.readUInt16LE(eocdOffset + 10);
  const cdOffset = buf.readUInt32LE(eocdOffset + 16);
  let pos = cdOffset;
  const out = [];

  for (let idx = 0; idx < totalEntries; idx++) {
    if (pos + 46 > buf.length || buf.readUInt32LE(pos) !== 0x02014b50) {
      throw new Error('Corrupt ZIP central directory header');
    }
    const method = buf.readUInt16LE(pos + 10);
    const compressedSize = buf.readUInt32LE(pos + 20);
    const uncompressedSize = buf.readUInt32LE(pos + 24);
    const nameLen = buf.readUInt16LE(pos + 28);
    const extraLen = buf.readUInt16LE(pos + 30);
    const commentLen = buf.readUInt16LE(pos + 32);
    const localHeaderOffset = buf.readUInt32LE(pos + 42);
    const name = buf.subarray(pos + 46, pos + 46 + nameLen).toString('utf8').replace(/\\/g, '/');
    pos += 46 + nameLen + extraLen + commentLen;

    if (name.endsWith('/')) continue;

    let data = null;
    if (!headersOnly) {
      if (localHeaderOffset + 30 > buf.length || buf.readUInt32LE(localHeaderOffset) !== 0x04034b50) {
        throw new Error(`Corrupt local header for ${name}`);
      }
      const lNameLen = buf.readUInt16LE(localHeaderOffset + 26);
      const lExtraLen = buf.readUInt16LE(localHeaderOffset + 28);
      const dataStart = localHeaderOffset + 30 + lNameLen + lExtraLen;
      const slice = buf.subarray(dataStart, dataStart + compressedSize);
      if (method === 0) {
        data = Buffer.from(slice);
      } else if (method === 8) {
        data = zlib.inflateRawSync(slice);
      } else {
        throw new Error(`Unsupported ZIP compression method ${method} for ${name}`);
      }
    }

    out.push({ name, uncompressedSize, compressedSize, data });
  }

  return out;
}

// ---- Database discovery, startup selection & path safety ----

function getStartupDbPath() {
  ensureStorageDirs();
  try {
    if (fs.existsSync(ACTIVE_DB_META)) {
      const parsed = JSON.parse(fs.readFileSync(ACTIVE_DB_META, 'utf8'));
      if (parsed && parsed.rel_path) {
        const candidate = resolveAllowedPath(parsed.rel_path, { allowZip: false });
        if (candidate && fs.existsSync(candidate) && isValidSqliteFile(candidate)) {
          return candidate;
        }
      }
    }
  } catch {
    /* ignore corrupt metadata */
  }
  return PRIMARY_DB_PATH;
}

function saveActiveDbPath(absPath) {
  ensureStorageDirs();
  const rel = path.relative(BACK_DIR, path.resolve(absPath)).replace(/\\/g, '/');
  fs.writeFileSync(ACTIVE_DB_META, JSON.stringify({ rel_path: rel, updated_at: new Date().toISOString() }, null, 2));
}

function resolveAllowedPath(relOrId, { allowZip = true, allowRoot = true } = {}) {
  const rel = String(relOrId || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!rel || rel.split('/').some((seg) => !seg || seg === '.' || seg === '..')) return null;

  const abs = path.resolve(BACK_DIR, rel);
  const inDatabases = abs.startsWith(path.resolve(DATABASES_DIR) + path.sep);
  const inBackups = abs.startsWith(path.resolve(BACKUPS_DIR) + path.sep);
  const inRoot = allowRoot && path.dirname(abs) === path.resolve(BACK_DIR);
  if (!inDatabases && !inBackups && !inRoot) return null;

  const ext = path.extname(abs).toLowerCase();
  const validExt = ext === '.db' || ext === '.sqlite' || ext === '.sqlite3' || (allowZip && ext === '.zip');
  if (!validExt) return null;

  return abs;
}

function describeDbFile(absPath, activeAbsPath) {
  const st = fs.statSync(absPath);
  const rel = path.relative(BACK_DIR, absPath).replace(/\\/g, '/');
  const folder = rel.includes('/') ? rel.split('/')[0] : 'primary';
  return {
    id: rel,
    name: path.basename(absPath),
    rel_path: rel,
    folder,
    bytes: st.size,
    human: humanBytes(st.size),
    modified_at: st.mtime.toISOString(),
    is_active: path.resolve(absPath) === path.resolve(activeAbsPath),
    is_primary: path.resolve(absPath) === path.resolve(PRIMARY_DB_PATH),
    format: 'db',
  };
}

function inspectZipSummary(absPath) {
  const summary = {
    includes_avatars: false,
    avatar_files: 0,
    avatar_bytes: 0,
    db_name: null,
    db_bytes: 0,
  };
  try {
    const buf = fs.readFileSync(absPath);
    const entries = readZipCentralEntries(buf, { headersOnly: true });
    for (const e of entries) {
      const lower = e.name.toLowerCase();
      if (!summary.db_name && (lower.endsWith('.db') || lower.endsWith('.sqlite') || lower.endsWith('.sqlite3'))) {
        summary.db_name = path.basename(e.name);
        summary.db_bytes = e.uncompressedSize;
      } else if (lower.startsWith('avatars/')) {
        summary.includes_avatars = true;
        summary.avatar_files += 1;
        summary.avatar_bytes += e.uncompressedSize;
      }
    }
  } catch {
    /* ignore unreadable zip summary */
  }
  summary.avatar_human = humanBytes(summary.avatar_bytes);
  return summary;
}

function listAllDatabasesAndBackups(activeDbPath, avatarDir) {
  ensureStorageDirs();
  const activeAbs = path.resolve(activeDbPath || PRIMARY_DB_PATH);
  const databases = [];
  const backups = [];

  const scanDbDir = (dir) => {
    if (!fs.existsSync(dir)) return;
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const abs = path.join(dir, entry.name);
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.db' || ext === '.sqlite' || ext === '.sqlite3') {
        try {
          databases.push(describeDbFile(abs, activeAbs));
        } catch {}
      }
    }
  };

  scanDbDir(BACK_DIR);
  scanDbDir(DATABASES_DIR);
  scanDbDir(BACKUPS_DIR);

  databases.sort((a, b) => {
    if (a.is_active !== b.is_active) return a.is_active ? -1 : 1;
    if (a.is_primary !== b.is_primary) return a.is_primary ? -1 : 1;
    return new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime();
  });

  if (fs.existsSync(BACKUPS_DIR)) {
    for (const entry of fs.readdirSync(BACKUPS_DIR, { withFileTypes: true })) {
      if (!entry.isFile()) continue;
      const abs = path.join(BACKUPS_DIR, entry.name);
      const ext = path.extname(entry.name).toLowerCase();
      const st = fs.statSync(abs);
      const rel = path.relative(BACK_DIR, abs).replace(/\\/g, '/');
      if (ext === '.db' || ext === '.sqlite' || ext === '.sqlite3') {
        backups.push({
          id: rel,
          name: entry.name,
          rel_path: rel,
          format: 'db',
          includes_avatars: false,
          avatar_files: 0,
          avatar_bytes: 0,
          avatar_human: '0 B',
          bytes: st.size,
          human: humanBytes(st.size),
          modified_at: st.mtime.toISOString(),
          is_active: path.resolve(abs) === activeAbs,
        });
      } else if (ext === '.zip') {
        const zipMeta = inspectZipSummary(abs);
        backups.push({
          id: rel,
          name: entry.name,
          rel_path: rel,
          format: 'zip',
          ...zipMeta,
          bytes: st.size,
          human: humanBytes(st.size),
          modified_at: st.mtime.toISOString(),
          is_active: false,
        });
      }
    }
    backups.sort((a, b) => new Date(b.modified_at).getTime() - new Date(a.modified_at).getTime());
  }

  const activeObj = databases.find((d) => d.is_active) || describeDbFile(activeAbs, activeAbs);
  const avatarsStats = walkDirStats(avatarDir);

  return {
    active: activeObj,
    databases,
    backups,
    avatars: {
      dir: path.basename(avatarDir || 'avatars'),
      files: avatarsStats.files,
      bytes: avatarsStats.bytes,
      human: humanBytes(avatarsStats.bytes),
    },
  };
}

function buildBundleBufferForDb(absDbPath, avatarDir) {
  const dbBuf = fs.readFileSync(absDbPath);
  const entries = [
    { name: path.basename(absDbPath), data: dbBuf, store: false },
  ];
  const avatarFiles = collectFilesRecursively(avatarDir, 'avatars');
  for (const af of avatarFiles) {
    try {
      entries.push({ name: af.zipPath, data: fs.readFileSync(af.absPath), store: true });
    } catch {}
  }
  return {
    buffer: createZipBuffer(entries),
    avatarFilesCount: avatarFiles.length,
  };
}

function takeBackup(activeDbPath, avatarDir, { label = '', includeAvatars = false } = {}) {
  ensureStorageDirs();
  const base = `${safeName(label || path.basename(activeDbPath, path.extname(activeDbPath)), 'backup')}_${timestampSlug()}`;
  if (includeAvatars) {
    const filename = `${base}.zip`;
    const dest = path.join(BACKUPS_DIR, filename);
    const { buffer, avatarFilesCount } = buildBundleBufferForDb(activeDbPath, avatarDir);
    fs.writeFileSync(dest, buffer);
    return {
      ok: true,
      filename,
      rel_path: path.relative(BACK_DIR, dest).replace(/\\/g, '/'),
      format: 'zip',
      includes_avatars: true,
      avatar_files: avatarFilesCount,
      bytes: buffer.length,
      human: humanBytes(buffer.length),
    };
  }
  const filename = `${base}.db`;
  const dest = path.join(BACKUPS_DIR, filename);
  fs.copyFileSync(activeDbPath, dest);
  const st = fs.statSync(dest);
  return {
    ok: true,
    filename,
    rel_path: path.relative(BACK_DIR, dest).replace(/\\/g, '/'),
    format: 'db',
    includes_avatars: false,
    avatar_files: 0,
    bytes: st.size,
    human: humanBytes(st.size),
  };
}

function safeRestoreAvatarsFromZipEntries(entries, avatarDir) {
  if (!avatarDir) return { files_restored: 0, bytes_restored: 0 };
  const root = path.resolve(avatarDir);
  fs.mkdirSync(root, { recursive: true });
  let filesRestored = 0;
  let bytesRestored = 0;
  for (const e of entries) {
    const norm = String(e.name || '').replace(/\\/g, '/').replace(/^\/+/, '');
    if (!norm.toLowerCase().startsWith('avatars/')) continue;
    const rel = norm.slice('avatars/'.length);
    if (!rel || rel.split('/').some((seg) => !seg || seg === '.' || seg === '..')) continue;
    const abs = path.resolve(root, rel);
    if (abs === root || !abs.startsWith(root + path.sep)) continue;
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, e.data);
    filesRestored += 1;
    bytesRestored += e.data.length;
  }
  return { files_restored: filesRestored, bytes_restored: bytesRestored };
}

function extractZipBackupPayload(zipBuffer) {
  const entries = readZipCentralEntries(zipBuffer, { headersOnly: false });
  const dbEntry = entries.find((e) => {
    const lower = e.name.toLowerCase();
    return lower.endsWith('.db') || lower.endsWith('.sqlite') || lower.endsWith('.sqlite3');
  });
  if (!dbEntry || !isValidSqliteBuffer(dbEntry.data)) {
    throw new Error('ZIP archive does not contain a valid SQLite database (.db/.sqlite)');
  }
  return { dbEntry, allEntries: entries };
}

module.exports = {
  BACK_DIR,
  PRIMARY_DB_PATH,
  DATABASES_DIR,
  BACKUPS_DIR,
  ensureStorageDirs,
  isValidSqliteBuffer,
  isValidSqliteFile,
  safeName,
  humanBytes,
  walkDirStats,
  getStartupDbPath,
  saveActiveDbPath,
  resolveAllowedPath,
  listAllDatabasesAndBackups,
  buildBundleBufferForDb,
  takeBackup,
  safeRestoreAvatarsFromZipEntries,
  extractZipBackupPayload,
};
