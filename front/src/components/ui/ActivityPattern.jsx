import React, { useEffect, useMemo, useState } from 'react';
import { activityApi } from '../../services/api';

const fmtHour = (h) => {
  const hr = ((h % 24) + 24) % 24;
  const ampm = hr >= 12 ? 'PM' : 'AM';
  const disp = hr % 12 === 0 ? 12 : hr % 12;
  return `${disp} ${ampm}`;
};

/**
 * Online-pattern summary (#35): renders the "Usually active between X–Y" hint
 * and a compact 24-hour histogram for a user, built from every timestamp the
 * local DB has observed (watch activities, topics, comments, messages,
 * picture/name/bio changes, last-seen).
 *
 * The backend returns hour counts in UTC; they are shifted into the viewer's
 * local timezone here so the summary matches the times you see everywhere else.
 */
export function ActivityPattern({ userId, compact = true }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;
    if (!userId) return;
    setLoading(true);
    setError('');
    activityApi.pattern(userId)
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || 'Failed to load activity pattern');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [userId]);

  // Shift UTC hour bins into the viewer's local timezone.
  const local = useMemo(() => {
    if (!data?.hours_utc) return null;
    const offsetHours = -new Date().getTimezoneOffset() / 60;
    const shifted = new Array(24).fill(0);
    data.hours_utc.forEach((count, utcHour) => {
      let localHour = (utcHour + offsetHours) % 24;
      if (localHour < 0) localHour += 24;
      shifted[Math.round(localHour) % 24] += count;
    });
    return shifted;
  }, [data]);

  // Best contiguous activity window (3 hours wide, wrap-around).
  const window = useMemo(() => {
    if (!local) return null;
    const total = local.reduce((a, b) => a + b, 0);
    if (total < 5) return null; // not enough observations to be meaningful
    const W = 3;
    let bestSum = -1;
    let bestStart = 0;
    for (let start = 0; start < 24; start += 1) {
      let sum = 0;
      for (let i = 0; i < W; i += 1) sum += local[(start + i) % 24];
      if (sum > bestSum) {
        bestSum = sum;
        bestStart = start;
      }
    }
    return { start: bestStart, end: (bestStart + W) % 24, share: bestSum / total };
  }, [local]);

  if (loading && !data) {
    return <p className="text-[11px] text-gray-400 mt-1">Loading activity pattern…</p>;
  }
  if (error) {
    return <p className="text-[11px] text-red-500 mt-1">{error}</p>;
  }
  if (!data) return null;

  if (data.sample_count < 5) {
    return (
      <p className="text-[11px] text-gray-400 mt-1" title="More observed activity is needed before an active-hours pattern can be estimated">
        Activity pattern: not enough data yet ({data.sample_count} sample{data.sample_count === 1 ? '' : 's'})
      </p>
    );
  }

  const max = Math.max(...local, 1);
  const barColor = (i) => {
    if (!window) return 'bg-gray-300';
    const inWindow = (i >= window.start && i < window.start + 3) || (window.start + 3 > 24 && i < (window.start + 3) % 24);
    return inWindow ? 'bg-cyan-500' : 'bg-gray-300';
  };

  return (
    <div className="mt-1.5">
      <div className="flex items-center gap-1.5 flex-wrap text-[11px]">
        <span className="text-cyan-800 font-medium">
          🕒 Usually active {fmtHour(window.start)} – {fmtHour(window.end)}
        </span>
        <span className="text-gray-400">
          ({Math.round(window.share * 100)}% of {data.sample_count} logged activities, your local time)
        </span>
      </div>
      {!compact && (
        <div className="flex items-end gap-[2px] h-10 mt-1.5" aria-label="Activity by hour of day">
          {local.map((count, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t ${barColor(i)}`}
              style={{ height: `${Math.max(4, (count / max) * 100)}%` }}
              title={`${fmtHour(i)} — ${count} activities`}
            />
          ))}
        </div>
      )}
      {!compact && data.latest_sample && (
        <p className="text-[10px] text-gray-400 mt-1">
          Latest observed activity: {new Date(data.latest_sample).toLocaleString()}
        </p>
      )}
    </div>
  );
}

export default ActivityPattern;
