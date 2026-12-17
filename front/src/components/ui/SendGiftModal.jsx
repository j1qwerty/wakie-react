import React, { useEffect, useState, useMemo } from 'react';
import { Modal } from './Modal';
import { Button } from './Button';
import { Badge } from './Badge';
import { useApp } from '../../context/AppContext';
import { giftsApi, resolveWakieImageUrl } from '../../services/api';

/**
 * #18 Send a virtual gift (#18): browse the Wakie gifts catalog
 * (paidfeatures.gifts.get_list) with your coins balance (paidfeatures.get)
 * and send one via paidfeatures.gifts.send.
 */
export function SendGiftModal({ userId, userName, onClose, onSent }) {
  const { connected } = useApp();
  const [store, setStore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState('');

  const load = async (refresh = false) => {
    setLoading(true);
    setError('');
    try {
      const res = await giftsApi.store(refresh);
      setStore(res);
    } catch (e) {
      setError(e.message || 'Failed to load the gifts store.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const catalog = useMemo(() => {
    const list = Array.isArray(store?.catalog) ? store.catalog : [];
    if (!search.trim()) return list;
    const q = search.trim().toLowerCase();
    return list.filter((g) => String(g.caption || '').toLowerCase().includes(q));
  }, [store, search]);

  const coins = store?.coins_balance;

  const send = async () => {
    if (!selected || sending) return;
    setSending(true);
    setNote('');
    setError('');
    try {
      await giftsApi.send(userId, selected.id);
      setNote(`Gift "${selected.caption || selected.id}" sent to ${userName || 'user'}!`);
      if (onSent) onSent(selected);
      setTimeout(() => onClose(), 1400);
    } catch (e) {
      setError(e.message || 'Failed to send gift.');
    } finally {
      setSending(false);
    }
  };

  return (
    <Modal isOpen onClose={onClose} title={`Send a gift to ${userName || 'user'}`}>
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <Badge variant={connected ? 'success' : 'warning'}>{connected ? 'Live' : 'Offline'}</Badge>
            {coins !== null && coins !== undefined ? (
              <Badge variant="primary">🪙 {coins} coins</Badge>
            ) : (
              <span className="text-xs text-gray-500">Coins balance unknown until connected.</span>
            )}
            {store?.active_sub?.type && <Badge variant="info">Wakie Plus</Badge>}
          </div>
          <Button size="sm" variant="ghost" onClick={() => load(true)} loading={loading} title="Refetch coins balance & catalog from Wakie">
            Refresh
          </Button>
        </div>

        {error && <p className="text-xs text-red-600">{error}</p>}
        {note && <p className="text-xs text-green-700">{note}</p>}

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search gifts by name…"
          className="w-full border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-amber-300"
        />

        <div className="max-h-72 overflow-y-auto border border-gray-200 rounded-lg p-2 bg-gray-50">
          {loading && !store ? (
            <p className="text-xs text-gray-500 text-center py-6">Loading the gifts catalog from Wakie (can take up to 40s)…</p>
          ) : catalog.length === 0 ? (
            <p className="text-xs text-gray-500 text-center py-6">
              {connected ? 'No gifts found.' : 'Connect to Wakie to load the gifts catalog.'}
            </p>
          ) : (
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {catalog.map((g) => {
                const cost = Number(g.cost) || 0;
                const affordable = coins === null || coins === undefined ? true : cost <= coins;
                const isSel = selected?.id === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => { setSelected(g); setNote(''); }}
                    title={`${g.caption || 'Gift'} — ${cost} coins${g.is_new ? ' (new)' : ''}`}
                    className={`relative flex flex-col items-center gap-1 p-2 rounded-lg border transition-colors cursor-pointer ${
                      isSel
                        ? 'border-amber-400 bg-amber-100 ring-2 ring-amber-300'
                        : affordable
                          ? 'border-gray-200 bg-white hover:border-amber-300'
                          : 'border-gray-200 bg-gray-100 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <img src={resolveWakieImageUrl(g.url || '')} alt={g.caption || 'gift'} className="w-10 h-10 object-contain" loading="lazy" />
                    <span className="text-[10px] text-gray-700 leading-tight text-center line-clamp-2">{g.caption || g.type || 'Gift'}</span>
                    <span className="text-[10px] font-semibold text-amber-700">🪙 {cost}</span>
                    {g.is_new && <span className="absolute top-0.5 right-0.5 text-[9px] bg-green-100 text-green-700 border border-green-200 rounded px-1">NEW</span>}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-gray-500">
            {selected ? `Selected: ${selected.caption || selected.id} (${Number(selected.cost) || 0} coins)` : 'Select a gift above.'}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={onClose}>Cancel</Button>
            <Button
              variant="primary"
              disabled={!selected || sending || !connected}
              loading={sending}
              onClick={send}
              title={connected ? 'Send this gift on Wakie (paidfeatures.gifts.send)' : 'Connect to Wakie first'}
            >
              🎁 Send gift
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default SendGiftModal;
