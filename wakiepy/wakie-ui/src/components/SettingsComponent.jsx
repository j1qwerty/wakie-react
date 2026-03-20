// components/SettingsComponent.jsx
import { useState, useEffect } from "react";
import { Settings, Folder, Download, Save, CheckCircle, X } from "lucide-react";
import { api } from "../api";

export function SettingsComponent() {
  const [folder, setFolder] = useState("exports/avatars");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const [showClear, setShowClear] = useState(false);

  useEffect(() => {
    api.getSettings().then(s => {
      if (s.image_folder) setFolder(s.image_folder);
    });
  }, []);

  async function handleSave() {
    setLoading(true);
    try {
      await api.saveSettings({ image_folder: folder });
      setMsg({ text: "Settings saved!", type: "success" });
      setTimeout(() => setMsg(null), 3000);
    } catch (e) {
      setMsg({ text: "Failed to save", type: "error" });
    }
    setLoading(false);
  }

  async function handleExportTopics(feedType) {
    setLoading(true);
    try {
      const res = await api.exportTopics(feedType);
      setMsg({ text: res.result === "exported" ? "Topics exported to CSV!" : "Export failed", type: res.result === "exported" ? "success" : "error" });
    } catch (e) {
      setMsg({ text: "Export error", type: "error" });
    }
    setLoading(false);
  }

  return (
    <div className="bg-surface-800 border border-surface-600 rounded-2xl p-4 shadow-xl mt-4">
      <div className="flex items-center gap-2 mb-4">
        <Settings size={18} className="text-brand-400" />
        <h2 className="text-base font-semibold text-white">Application Settings</h2>
      </div>

      <div className="mb-4">
        <label className="block text-xs font-medium text-gray-400 mb-1.5 flex items-center gap-1">
          <Folder size={12} /> Image Storage Folder
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={folder}
            onChange={(e) => setFolder(e.target.value)}
            className="flex-1 bg-surface-700 border border-surface-500 rounded-xl px-3 py-2 text-sm text-white focus:ring-1 focus:ring-brand-500 outline-none"
          />
          <button 
            onClick={handleSave}
            disabled={loading}
            className="bg-surface-600 hover:bg-surface-500 p-2 rounded-xl text-white transition-colors"
            title="Save Folder Path"
          >
            <Save size={18} />
          </button>
        </div>
      </div>

      {msg && (
        <div className={`text-[10px] px-3 py-2 rounded-lg mb-4 flex items-center gap-2 border ${
          msg.type === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
        }`}>
          {msg.type === 'success' && <CheckCircle size={12} />}
          {msg.text}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3">
        <button
          onClick={() => setShowExport(true)}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-surface-700 hover:bg-surface-600 border border-surface-500 rounded-xl py-2.5 text-xs font-semibold text-white transition-all disabled:opacity-50"
        >
          <Download size={14} /> Export Topics
        </button>
      </div>

      {showExport && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="w-full max-w-[360px] bg-surface-800 border border-surface-600 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-white">Export Topics</h3>
              <button
                onClick={() => setShowExport(false)}
                className="p-2 rounded-lg text-muted hover:text-white hover:bg-surface-700"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-xs text-muted mb-4">Choose which feed to export to CSV.</p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => { setShowExport(false); handleExportTopics("live"); }}
                className="w-full py-2.5 rounded-xl bg-surface-700 border border-surface-500 text-white text-sm font-semibold"
              >
                Live Feed
              </button>
              <button
                onClick={() => { setShowExport(false); handleExportTopics("personal"); }}
                className="w-full py-2.5 rounded-xl bg-surface-700 border border-surface-500 text-white text-sm font-semibold"
              >
                Personal Feed
              </button>
              <button
                onClick={() => { setShowExport(false); handleExportTopics("my"); }}
                className="w-full py-2.5 rounded-xl bg-surface-700 border border-surface-500 text-white text-sm font-semibold"
              >
                My Topics
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="mt-3">
        <button
          onClick={() => setShowClear(true)}
          disabled={loading}
          className="w-full py-2.5 rounded-xl border border-red-500/40 text-red-400 text-xs font-semibold hover:bg-red-500/10 transition-all disabled:opacity-50"
        >
          Clear Topics (Database)
        </button>
      </div>

      {showClear && (
        <div className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="w-full max-w-[360px] bg-surface-800 border border-surface-600 rounded-2xl p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-white">Clear Topics</h3>
              <button
                onClick={() => setShowClear(false)}
                className="p-2 rounded-lg text-muted hover:text-white hover:bg-surface-700"
              >
                <X size={16} />
              </button>
            </div>
            <p className="text-xs text-muted mb-4">Select which topics to clear from the database.</p>
            <div className="flex flex-col gap-2">
              <button
                onClick={async () => {
                  setShowClear(false);
                  const res = await api.clearTopics("live");
                  setMsg({ text: `Cleared ${res.deleted ?? 0} live topics.`, type: "success" });
                }}
                className="w-full py-2.5 rounded-xl bg-surface-700 border border-surface-500 text-white text-sm font-semibold"
              >
                Live Feed
              </button>
              <button
                onClick={async () => {
                  setShowClear(false);
                  const res = await api.clearTopics("personal");
                  setMsg({ text: `Cleared ${res.deleted ?? 0} personal topics.`, type: "success" });
                }}
                className="w-full py-2.5 rounded-xl bg-surface-700 border border-surface-500 text-white text-sm font-semibold"
              >
                My Feed
              </button>
              <button
                onClick={async () => {
                  setShowClear(false);
                  const res = await api.clearTopics("my");
                  setMsg({ text: `Cleared ${res.deleted ?? 0} my topics.`, type: "success" });
                }}
                className="w-full py-2.5 rounded-xl bg-surface-700 border border-surface-500 text-white text-sm font-semibold"
              >
                My Topics
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
