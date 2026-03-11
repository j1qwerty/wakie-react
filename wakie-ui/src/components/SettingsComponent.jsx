// components/SettingsComponent.jsx
import { useState, useEffect } from "react";
import { Settings, Folder, Download, Image as ImageIcon, Save, CheckCircle } from "lucide-react";
import { api } from "../api";

export function SettingsComponent() {
  const [folder, setFolder] = useState("exports/avatars");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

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

  async function handleExportTopics() {
    setLoading(true);
    try {
      const res = await api.exportTopics();
      setMsg({ text: res.result === "exported" ? "Topics exported to CSV!" : "Export failed", type: res.result === "exported" ? "success" : "error" });
    } catch (e) {
      setMsg({ text: "Export error", type: "error" });
    }
    setLoading(false);
  }

  async function handleExportImages() {
    setLoading(true);
    try {
      const res = await api.exportImages();
      setMsg({ text: res.result, type: "success" });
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

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={handleExportTopics}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-surface-700 hover:bg-surface-600 border border-surface-500 rounded-xl py-2.5 text-xs font-semibold text-white transition-all disabled:opacity-50"
        >
          <Download size={14} /> Export Topics
        </button>
        <button
          onClick={handleExportImages}
          disabled={loading}
          className="flex items-center justify-center gap-2 bg-surface-700 hover:bg-surface-600 border border-surface-500 rounded-xl py-2.5 text-xs font-semibold text-white transition-all disabled:opacity-50"
        >
          <ImageIcon size={14} /> Export Images
        </button>
      </div>
    </div>
  );
}
