import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { carouselApi, talksApi, resolveWakieImageUrl } from '../../services/api';
import { Avatar, Badge, Button, Card, EmptyState, PageLoader, RichText, ScrollTopButton } from '../../components/ui';

const fmtDateTime = (s) => {
  if (!s) return '—';
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? String(s) : d.toLocaleString();
};

function CarouselCard({ card, onRemove, removing }) {
  const c = card?.content || {};
  const author = c.author || {};
  const likes = c.likes || {};
  const attachments = (Array.isArray(c.attachments) ? c.attachments : []).map(resolveWakieImageUrl).filter(Boolean);
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      <div className="p-4 flex items-start gap-3 border-b border-gray-100">
        <Link to={`/users/${author.id}`} className="shrink-0">
          <Avatar src={author.avatar} name={author.name || 'User'} size="lg" />
        </Link>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <Link to={`/users/${author.id}`} className="font-semibold text-gray-900 hover:text-blue-700 truncate">
              {author.name || 'Unknown user'}
            </Link>
            {author.status === 'online' && <Badge variant="success" size="sm">online</Badge>}
            {author.rating && typeof author.rating.value === 'number' && (
              <Badge variant="default" size="sm">★ {author.rating.value.toFixed(1)}</Badge>
            )}
          </div>
          <p className="text-[11px] text-gray-400 mt-0.5">{fmtDateTime(card.created)}</p>
        </div>
      </div>
      <div className="p-4">
        <div className="text-sm text-gray-800 whitespace-pre-wrap">
          <RichText text={c.text || ''} />
        </div>
        {attachments.length > 0 && (
          <div className="mt-2 space-y-2">
            {attachments.map((url, i) => (
              <img key={i} src={url} alt="attachment" className="rounded-lg max-h-64 object-cover" loading="lazy" />
            ))}
          </div>
        )}
        <div className="flex items-center gap-3 mt-3 text-xs text-gray-500">
          <span>❤️ {likes.count || 0}</span>
          <span>💬 {c.comments_count ?? 0}</span>
          {c.is_boosted && <Badge variant="info" size="sm">Boosted</Badge>}
        </div>
      </div>
      <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-t border-gray-100">
        <Link
          to={`/topic/${c.id}`}
          className="px-3 py-1.5 rounded-lg border border-gray-300 bg-white text-xs font-medium text-gray-700 hover:bg-gray-100"
        >
          Open topic ↗
        </Link>
        <a
          href={`https://wakie.com/topic/${c.id}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50 text-xs font-medium text-blue-700 hover:bg-blue-100"
        >
          Wakie ↗
        </a>
        <div className="flex-1" />
        <Button size="sm" variant="danger" loading={removing} onClick={onRemove} title="Tell Wakie this card was removed and pull the next card">
          ✕ Skip &amp; next
        </Button>
      </div>
    </div>
  );
}

export function DiscoverPage() {
  const { connected } = useApp();
  const [cards, setCards] = useState([]);
  const [index, setIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [removing, setRemoving] = useState(false);
  const [error, setError] = useState('');
  const [talks, setTalks] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [carRes, talkRes] = await Promise.allSettled([carouselApi.load(), talksApi.list()]);
      if (carRes.status === 'fulfilled') {
        setCards(carRes.value.cards || []);
        setIndex(0);
      } else {
        setError(carRes.reason?.message || 'Failed to load carousel');
      }
      if (talkRes.status === 'fulfilled') setTalks(talkRes.value);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const current = cards[index] || null;
  const hasMore = index < cards.length - 1;

  const handleNext = async () => {
    if (!current?.content?.id) {
      setIndex((i) => i + 1);
      return;
    }
    setRemoving(true);
    try {
      await carouselApi.next(current.content.id, 'topic', 'card_removed');
    } catch (e) { /* best-effort */ }
    setRemoving(false);
    setIndex((i) => i + 1);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Discover (Carousel)</h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Swipe-style discovery feed from Wakie (<code>feed.carousel.load</code> / <code>feed.carousel.next</code>).
          </p>
        </div>
        <Button size="sm" variant="ghost" onClick={load}>↻ Refresh</Button>
      </div>

      {talks && Array.isArray(talks.requests) && talks.requests.length > 0 && (
        <Card>
          <div className="text-sm font-semibold text-gray-800 mb-1">Let&apos;s talk requests ({talks.requests.length})</div>
          <div className="space-y-1">
            {talks.requests.slice(0, 5).map((t, i) => (
              <div key={t.id || i} className="text-xs text-gray-700 bg-gray-50 border border-gray-100 rounded px-2 py-1">
                {t.user?.name || t.user_id || 'Unknown'} — {fmtDateTime(t.created)}
              </div>
            ))}
          </div>
        </Card>
      )}

      {error && (
        <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          {error} {connected ? '' : '(connect to Wakie to use the carousel)'}
        </div>
      )}

      {loading ? (
        <PageLoader />
      ) : !current ? (
        <EmptyState
          title={cards.length === 0 ? 'No carousel cards' : 'End of the deck'}
          description={
            cards.length === 0
              ? 'Wakie returned no discovery cards right now. Try Refresh later.'
              : 'You have seen all current cards. Refresh to load a new deck.'
          }
        />
      ) : (
        <>
          <div className="text-xs text-gray-400">
            Card {index + 1} of {cards.length}
          </div>
          <CarouselCard card={current} onRemove={handleNext} removing={removing} />
          <div className="flex justify-center gap-2">
            <Button size="sm" variant="outline" disabled={!hasMore} onClick={() => setIndex((i) => i + 1)}>
              Next card →
            </Button>
          </div>
        </>
      )}

      <ScrollTopButton />
    </div>
  );
}

export default DiscoverPage;
