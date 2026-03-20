// pages/ProfilePage.jsx
import { useState, useEffect } from "react";
import { User, Calendar, MessageSquare, Heart, Phone, Award, Zap } from "lucide-react";
import { api } from "../api";
import { VisitorsComponent } from "../components/VisitorsComponent";

export function ProfilePage({ connected }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const data = await api.profile();
        if (data.basic_info && Object.keys(data.basic_info).length > 0) {
          setProfile(data);
        }
      } catch (e) {
        console.error("Failed to fetch profile", e);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [connected]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-500"></div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
        <div className="w-16 h-16 rounded-full bg-surface-700 flex items-center justify-center mb-4">
          <User size={32} className="text-muted" />
        </div>
        <h2 className="text-lg font-bold text-white mb-2">No Profile Data</h2>
        <p className="text-sm text-muted">
          Connect to the WebSocket to load your profile details.
        </p>
      </div>
    );
  }

  const { basic_info, important_stats } = profile;

  return (
    <div className="flex flex-col px-4 pt-6 pb-28 animate-fade-in">
      <h1 className="text-xl font-bold text-white mb-6">My Profile</h1>

      {/* Header card */}
      <div className="bg-surface-800 border border-surface-600 rounded-2xl p-6 mb-6 flex flex-col items-center text-center">
        <div className="relative mb-4">
          <img 
            src={basic_info["Avatar URL"]} 
            alt={basic_info["Name"]}
            className="w-24 h-24 rounded-2xl object-cover border-2 border-brand-500/30"
          />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-brand-500 rounded-lg flex items-center justify-center border-2 border-surface-800">
            <Award size={14} className="text-white" />
          </div>
        </div>
        <h2 className="text-xl font-bold text-white">{basic_info["Name"]}</h2>
        <p className="text-xs text-brand-400 font-medium mb-3">{basic_info["Country"]} • {basic_info["Age"]}y • {basic_info["Gender"]}</p>
        <p className="text-sm text-gray-400 bg-surface-700/50 rounded-xl px-4 py-3 italic w-full">
          "{basic_info["About"]}"
        </p>
      </div>

      {/* Stats Grid */}
      <h3 className="text-xs font-bold text-muted uppercase tracking-wider mb-3 px-1">Account activity</h3>
      <div className="grid grid-cols-2 gap-3 mb-6">
        <StatRow icon={<MessageSquare size={16} />} label="Topics" value={important_stats["Total Topics"]} />
        <StatRow icon={<Phone size={16} />} label="Calls" value={important_stats["Total Calls"]} />
        <StatRow icon={<Heart size={16} />} label="Likes Given" value={important_stats["Likes Given"]} />
        <StatRow icon={<Heart size={16} />} label="Likes Recv" value={important_stats["Likes Received"]} />
        <StatRow icon={<Award size={16} />} label="Faved By" value={important_stats["Faved By Others"]} />
        <StatRow icon={<Calendar size={16} />} label="Joined" value={important_stats["Sign Up Date"]} isSmall />
      </div>

      <VisitorsComponent globalCount={profile.visitor_count} />

      <div className="bg-brand-500/10 border border-brand-500/20 rounded-2xl p-4 flex items-center gap-4 mt-4">
        <div className="p-2 bg-brand-500 rounded-xl">
           <Zap size={20} className="text-white" />
        </div>
        <div>
           <p className="text-sm font-bold text-white">Wakie Pro Status</p>
           <p className="text-xs text-brand-400">Your profile data is synced via WebSocket</p>
        </div>
      </div>
    </div>
  );
}

function StatRow({ icon, label, value, isSmall }) {
  return (
    <div className="bg-surface-800 border border-surface-600 rounded-xl p-3 flex flex-col gap-1">
      <div className="text-brand-400 mb-1">{icon}</div>
      <p className={`font-bold text-white ${isSmall ? 'text-xs' : 'text-lg'}`}>{value}</p>
      <p className="text-[10px] text-muted font-medium uppercase">{label}</p>
    </div>
  );
}
