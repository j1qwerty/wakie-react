// components/SearchBar.jsx
import { Search, X } from "lucide-react";

export function SearchBar({ value, onChange, placeholder = "Search…" }) {
  return (
    <div className="relative flex items-center">
      <Search
        size={15}
        className="absolute left-3 text-muted pointer-events-none"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="
          w-full bg-surface-700 border border-surface-500 rounded-xl
          pl-9 pr-9 py-2.5 text-sm text-white placeholder-muted
          focus:outline-none focus:ring-2 focus:ring-brand-500/50
          focus:border-brand-500 transition-all
        "
      />
      {value && (
        <button
          onClick={() => onChange("")}
          className="absolute right-3 text-muted hover:text-white transition-colors"
        >
          <X size={14} />
        </button>
      )}
    </div>
  );
}
