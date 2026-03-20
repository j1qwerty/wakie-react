// components/Avatar.jsx – square avatar, initials fallback
export function Avatar({ url, name = "?", size = 40 }) {
  const initials = (name || "?")
    .split(" ").slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "").join("");

  const px = `${size}px`;

  if (url) {
    return (
      <img
        src={url}
        alt={name}
        style={{ width: px, height: px }}
        className="rounded-md object-cover flex-shrink-0 bg-surface-700"
        onError={(e) => {
          e.currentTarget.style.display = "none";
          e.currentTarget.nextSibling && (e.currentTarget.nextSibling.style.display = "flex");
        }}
      />
    );
  }

  return (
    <div
      style={{ width: px, height: px, fontSize: size * 0.38 }}
      className="rounded-md flex-shrink-0 flex items-center justify-center
                 font-bold text-white select-none
                 bg-gradient-to-br from-brand-500 to-teal-400"
    >
      {initials}
    </div>
  );
}
