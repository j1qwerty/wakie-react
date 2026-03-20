// components/VisitorsComponent.jsx
import { useState, useEffect } from "react";
import { Users, User, MapPin, Clock, ChevronRight, X } from "lucide-react";
import { api } from "../api";
import { Avatar } from "./Avatar";

export function VisitorsComponent({ globalCount }) {
  const [visitors, setVisitors] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);

  async function loadVisitors() {
    setLoading(true);
    try {
      const data = await api.visitors();
      setVisitors(data.visitors || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadVisitors();
  }, []);

  return (
    <>
      <button 
        onClick={() => {
          loadVisitors();
          setShowModal(true);
        }}
        className="bg-surface-800 border border-surface-600 rounded-2xl p-4 flex items-center justify-between group hover:border-brand-500/50 transition-all active:scale-[0.98] w-full mt-4"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500/20">
            <Users size={20} />
          </div>
          <div className="text-left">
            <p className="text-sm font-bold text-white">Profile Visitors</p>
            <p className="text-xs text-muted">
              {globalCount || 0} total visitors • {visitors.length} stored
            </p>
          </div>
        </div>
        
        <div className="flex items-center -space-x-2 mr-2">
          {visitors.slice(0, 3).map((v, i) => (
            <div key={v.user_id} className="w-7 h-7 rounded-full border-2 border-surface-800 overflow-hidden bg-surface-700">
               <img src={v.avatar_url} alt="" className="w-full h-full object-cover" />
            </div>
          ))}
          <ChevronRight size={18} className="text-muted ml-4 group-hover:text-brand-400" />
        </div>
      </button>

      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-fade-in p-0">
          <div className="bg-surface-900 w-full max-w-[430px] rounded-t-3xl border-t border-surface-600 shadow-2xl h-[85dvh] flex flex-col animate-slide-up">
            <div className="p-4 border-b border-surface-700 flex items-center justify-between shrink-0">
              <h3 className="font-bold text-white flex items-center gap-2">
                <Users size={18} className="text-brand-400" />
                Profile Visitors
              </h3>
              <button 
                onClick={() => setShowModal(false)}
                className="p-2 hover:bg-surface-700 rounded-full text-muted transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3">
              {loading && visitors.length === 0 ? (
                 <div className="py-20 flex justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div></div>
              ) : visitors.length === 0 ? (
                <div className="py-20 text-center flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-surface-800 flex items-center justify-center text-muted">
                    <User size={32} />
                  </div>
                  <p className="text-sm text-muted">No visitors captured yet.</p>
                </div>
              ) : (
                visitors.map((v) => (
                  <div key={v.user_id} className="bg-surface-800 border border-surface-700 rounded-2xl p-3 flex items-center gap-3">
                    <Avatar url={v.avatar_url} name={v.name} size={44} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white truncate">{v.name}</p>
                      <div className="flex items-center gap-2 text-[10px] text-muted">
                        <span className="flex items-center gap-0.5"><MapPin size={10} /> {v.country}</span>
                        <span className="flex items-center gap-0.5"><Clock size={10} /> {v.last_seen.split('T')[0]}</span>
                      </div>
                    </div>
                    <p className="text-[10px] font-mono text-muted">#{v.user_id.slice(0,6)}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
