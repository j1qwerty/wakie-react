// pages/HomePage.jsx
import { useState, useEffect } from "react";
import { Wifi, WifiOff, Zap, Users, List, BarChart2 } from "lucide-react";
import { api } from "../api";
import { StatusBar } from "../components/StatusBar";
import { SettingsComponent } from "../components/SettingsComponent";

export function HomePage({ status, onConnected }) {
  const [token,    setToken]   = useState("47b4adf824f2387b31ee6b77cc5ad5ff2a86c1c55d551c0a6acdbe04f8b85eff");
  const [udid,     setUdid]    = useState("062123a9-a0f2-3874-89a8-61ed044b7921");
  const [loading,  setLoading] = useState(false);
  const [msg,      setMsg]     = useState(null); // { text, type: 'success'|'error'|'info' }
  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    api.config().then((cfg) => {
      setToken(cfg.token || "");
      setUdid(cfg.udid  || "");
    }).catch(() => {});

    api.getAccounts().then(res => {
      if (res && res.accounts) setAccounts(res.accounts);
    }).catch(() => {});
  }, []);

  async function handleConnect() {
    setLoading(true);
    setMsg({ text: "Connecting to Wakie…", type: "info" });
    try {
      const cfg = await api.config();
      const res = await api.connect({ token, udid, payload: cfg.payload });
      if (res.connected) {
        setMsg({ text: "🟢 Connected & authenticated successfully!", type: "success" });
        onConnected?.();
      } else {
        setMsg({ text: `❌ Failed: ${res.result}`, type: "error" });
      }
    } catch (e) {
      setMsg({ text: `❌ Can't reach server. Is main.py running? (${e.message})`, type: "error" });
    }
    setLoading(false);
  }

  async function handleDisconnect() {
    setLoading(true);
    try {
      await api.disconnect();
      setMsg({ text: "🔴 Disconnected.", type: "info" });
      onConnected?.();
    } catch {}
    setLoading(false);
  }

  const connected = status?.connected;

  const msgColors = {
    success: "bg-green-900/40 border-green-600/50 text-green-300",
    error:   "bg-red-900/40   border-red-600/50   text-red-300",
    info:    "bg-blue-900/30  border-blue-600/40  text-blue-300",
  };

  return (
    <div className="flex flex-col gap-5 px-4 pt-6 pb-28">

      {/* App header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-brand-500 to-teal-400
                          flex items-center justify-center shadow-lg shadow-brand-500/30">
            <Zap size={22} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-tight">Wakie Tracker</h1>
            <p className="text-xs text-muted">Live WebSocket Feed Monitor</p>
          </div>
        </div>
        <StatusBar status={status} />
      </div>

      {/* Connection card */}
      <div className="bg-surface-800 border border-surface-600 rounded-2xl p-4 shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          {connected
            ? <Wifi size={18} className="text-green-400" />
            : <WifiOff size={18} className="text-muted" />}
          <h2 className="text-base font-semibold text-white">WebSocket Connection</h2>
        </div>

        <p className="text-xs text-muted leading-relaxed mb-4">
          Once connected the tracker runs in background, fetching new topics
          every&nbsp;2&nbsp;seconds and saving all data to SQLite automatically.
        </p>

        {/* Existing Accounts List */}
        {!connected && accounts && accounts.length > 0 && (
          <div className="mb-4">
            <label className="block text-xs font-medium text-gray-400 mb-2">Saved Accounts</label>
            <div className="flex flex-col gap-2">
              {accounts.map(acc => (
                <button
                  key={acc.token}
                  onClick={() => {
                    setToken(acc.token);
                    setUdid(acc.udid);
                  }}
                  className={`
                    flex items-center gap-3 p-3 rounded-xl border text-left transition-all
                    ${token === acc.token 
                      ? 'bg-brand-500/10 border-brand-500/50' 
                      : 'bg-surface-700 border-surface-600 hover:border-surface-500'}
                  `}
                >
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-surface-600 flex-shrink-0">
                    {acc.avatar_url ? (
                      <img src={acc.avatar_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-muted">User</div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">{acc.name || "Unknown"}</h3>
                    <p className="text-[10px] font-mono text-muted truncate max-w-[200px]">{acc.token.slice(0, 15)}...</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Token */}
        <div className="mb-3">
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Auth Token</label>
          <input
            id="input-token"
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="X-AUTH-TOKEN"
            spellCheck={false}
            className="
              w-full bg-surface-700 border border-surface-500 rounded-xl
              px-3 py-2.5 text-sm text-white placeholder-muted font-mono
              focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500
              transition-all
            "
          />
        </div>

        {/* UDID */}
        <div className="mb-4">
          <label className="block text-xs font-medium text-gray-400 mb-1.5">Device UDID</label>
          <input
            id="input-udid"
            type="text"
            value={udid}
            onChange={(e) => setUdid(e.target.value)}
            placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx"
            spellCheck={false}
            className="
              w-full bg-surface-700 border border-surface-500 rounded-xl
              px-3 py-2.5 text-sm text-white placeholder-muted font-mono
              focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500
              transition-all
            "
          />
        </div>

        {/* Alert message */}
        {msg && (
          <div className={`text-xs rounded-xl px-3 py-2.5 mb-4 border ${msgColors[msg.type]}`}>
            {msg.text}
          </div>
        )}

        {/* CTA button */}
        {connected ? (
          <button
            id="btn-disconnect"
            onClick={handleDisconnect}
            disabled={loading}
            className="
              w-full flex items-center justify-center gap-2
              bg-red-600/20 border border-red-600/50 text-red-400
              rounded-xl py-3 text-sm font-semibold
              hover:bg-red-600/30 transition-all active:scale-[0.98]
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            <WifiOff size={16} />
            {loading ? "Disconnecting…" : "Disconnect"}
          </button>
        ) : (
          <button
            id="btn-connect"
            onClick={handleConnect}
            disabled={loading}
            className="
              w-full flex items-center justify-center gap-2
              bg-gradient-to-r from-brand-500 to-teal-500
              text-white rounded-xl py-3 text-sm font-semibold
              hover:from-brand-600 hover:to-teal-500
              shadow-lg shadow-brand-500/30
              transition-all active:scale-[0.98]
              disabled:opacity-50 disabled:cursor-not-allowed
            "
          >
            <Wifi size={16} />
            {loading ? "Connecting…" : "🚀 Connect to Wakie"}
          </button>
        )}
      </div>

      <SettingsComponent />

      {/* Stats grid — only when connected */}
      {status && (
        <div className="grid grid-cols-2 gap-3">
          <StatTile
            icon={<List size={18} className="text-brand-400" />}
            label="Live Topics"
            value={status.live_topics ?? 0}
            color="from-brand-500/10 to-brand-500/5"
          />
          <StatTile
            icon={<List size={18} className="text-teal-400" />}
            label="Personal Feed"
            value={status.personal_topics ?? 0}
            color="from-teal-500/10 to-teal-500/5"
          />
          <StatTile
            icon={<Users size={18} className="text-purple-400" />}
            label="Users Found"
            value={status.users_count ?? 0}
            color="from-purple-500/10 to-purple-500/5"
          />
          <StatTile
            icon={<BarChart2 size={18} className="text-orange-400" />}
            label="Total Stored"
            value={status.total_topics ?? 0}
            color="from-orange-500/10 to-orange-500/5"
          />
        </div>
      )}
    </div>
  );
}

function StatTile({ icon, label, value, color }) {
  return (
    <div className={`
      bg-gradient-to-br ${color}
      border border-surface-600 rounded-2xl p-4
      flex flex-col gap-2
    `}>
      {icon}
      <p className="text-2xl font-bold text-white tabular-nums">{value.toLocaleString()}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
