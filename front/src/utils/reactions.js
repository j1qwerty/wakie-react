export const WAKIE_REACTIONS = [
  { key: 'thumbs_up', emoji: '👍', label: 'Like' },
  { key: 'red_heart', emoji: '❤️', label: 'Love' },
  { key: 'face_joy', emoji: '😂', label: 'Haha' },
  { key: 'face_open_mouth', emoji: '😮', label: 'Wow' },
  { key: 'face_cry', emoji: '😢', label: 'Sad' },
  { key: 'folded_hands', emoji: '🙏', label: 'Support' },
];

const REACTION_MAP = Object.fromEntries(WAKIE_REACTIONS.map((r) => [r.key, r]));

export function getReactionMeta(key) {
  if (!key) return { key: 'thumbs_up', emoji: '👍', label: 'Like' };
  return REACTION_MAP[key] || { key, emoji: key, label: key };
}
