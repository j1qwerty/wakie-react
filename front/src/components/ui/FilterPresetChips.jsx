import React, { useState } from 'react';

/**
 * One-click chips for saved filter presets (#36).
 *
 * getFilters:  () => object  — collect the page's current filter state
 * applyFilters: (filters) => void — apply a preset back onto the page
 */
export function FilterPresetChips({ presets, onSave, onRemove, getFilters, applyFilters }) {
  const [nameDraft, setNameDraft] = useState('');
  const [showSave, setShowSave] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    const name = nameDraft.trim();
    if (!name) return;
    onSave(name, getFilters());
    setNameDraft('');
    setShowSave(false);
  };

  return (
    <div className="flex items-center gap-1.5 flex-wrap">
      {presets.length > 0 && (
        <span className="text-[11px] text-gray-400 font-medium">Presets:</span>
      )}
      {presets.map((preset) => (
        <span
          key={preset.id}
          className="inline-flex items-center gap-1 pl-2 pr-1 py-0.5 rounded-full border border-blue-200 bg-blue-50 text-blue-800 text-xs font-medium hover:bg-blue-100 transition-colors"
        >
          <button
            type="button"
            onClick={() => applyFilters(preset.filters)}
            title={`Apply preset "${preset.name}"`}
            className="cursor-pointer"
          >
            ⚡ {preset.name}
          </button>
          <button
            type="button"
            onClick={() => onRemove(preset.id)}
            title={`Delete preset "${preset.name}"`}
            aria-label={`Delete preset ${preset.name}`}
            className="text-blue-400 hover:text-red-600 font-bold cursor-pointer"
          >
            ×
          </button>
        </span>
      ))}

      {showSave ? (
        <form onSubmit={handleSave} className="inline-flex items-center gap-1">
          <input
            type="text"
            value={nameDraft}
            onChange={(e) => setNameDraft(e.target.value)}
            placeholder="Preset name…"
            autoFocus
            className="px-2 py-0.5 text-xs rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400 w-32"
          />
          <button
            type="submit"
            className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-xs font-medium hover:bg-blue-700 cursor-pointer"
          >
            Save
          </button>
          <button
            type="button"
            onClick={() => { setShowSave(false); setNameDraft(''); }}
            className="text-xs text-gray-400 hover:text-gray-700 cursor-pointer"
          >
            Cancel
          </button>
        </form>
      ) : (
        <button
          type="button"
          onClick={() => setShowSave(true)}
          title="Save the current filters as a one-click preset (stored locally)"
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full border border-gray-300 bg-white text-gray-600 text-xs font-medium hover:bg-gray-50 cursor-pointer"
        >
          ＋ Save filters
        </button>
      )}
    </div>
  );
}

export default FilterPresetChips;
