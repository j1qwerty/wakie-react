// components/NavBar.jsx
import { Home, Radio, Users, User, MessageCircle } from "lucide-react";

const TABS = [
  { id: "home",    label: "Home",    Icon: Home  },
  { id: "feed",    label: "Feed",    Icon: Radio },
  { id: "chats",   label: "Chats",   Icon: MessageCircle },
  { id: "users",   label: "Users",   Icon: Users },
  { id: "profile", label: "Profile", Icon: User  },
];

export function NavBar({ active, onNavigate }) {
  return (
    <nav className="
      fixed bottom-0 left-1/2 -translate-x-1/2
      w-full max-w-[430px]
      flex items-stretch
      bg-surface-800/95 backdrop-blur-md
      border-t border-surface-600
      z-50 safe-area-pb
    ">
      {TABS.map(({ id, label, Icon }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            id={`nav-${id}`}
            onClick={() => onNavigate(id)}
            className={`
              flex-1 flex flex-col items-center justify-center gap-1
              py-3 transition-all duration-200
              ${isActive
                ? "text-brand-400"
                : "text-muted hover:text-gray-300"
              }
            `}
          >
            <div className={`
              p-1.5 rounded-xl transition-all duration-200
              ${isActive ? "bg-brand-500/15" : ""}
            `}>
              <Icon size={21} strokeWidth={isActive ? 2.2 : 1.8} />
            </div>
            <span className={`text-[10px] font-medium ${isActive ? "text-brand-400" : "text-muted"}`}>
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
