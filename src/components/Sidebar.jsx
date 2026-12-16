import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  Brain,
  ChevronRight,
  CircleUserRound,
  Headphones,
  Home,
  Layers3,
  LogOut,
  MessageCircle,
  Settings,
  Trophy,
  Volume2,
  Waypoints,
  X,
} from "lucide-react";
import Logo from "./Logo";
import { useAuth } from "../context/AuthContext";

const groups = [
  {
    label: "Workspace",
    items: [
      ["/app", "Dashboard", Home],
      ["/app/learn", "Learn", BookOpen],
      ["/app/lessons", "Lessons", Layers3],
      ["/app/vocabulary", "Vocabulary", Brain],
      ["/app/flashcards", "Flashcards", Waypoints],
      ["/app/quizzes", "Quizzes", Trophy],
      ["/app/pronunciation", "Pronunciation", Volume2],
    ],
  },
  {
    label: "Immersion",
    items: [["/app/vr", "Conversation Lab", Headphones]],
  },
  {
    label: "Insights",
    items: [
      ["/app/progress", "Progress", BarChart3],
      ["/app/leaderboard", "Leaderboard", Trophy],
    ],
  },
];

export default function Sidebar({ open, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const signOut = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="sidebar-head">
        <Logo />
        <button className="mobile-close" onClick={onClose}>
          <X size={19} />
        </button>
      </div>

      <div className="sidebar-scroll">
        {groups.map((group) => (
          <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map(([to, label, Icon]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/app"}
                className={({ isActive }) =>
                  `side-link ${isActive ? "active" : ""}`
                }
                onClick={onClose}
              >
                <Icon size={17} />
                <span>{label}</span>
                {label === "Conversation Lab" && (
                  <span className="nav-new">Live</span>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <NavLink className="side-link" to="/app/profile">
          <CircleUserRound size={17} />
          <span>{user?.name || "Profile"}</span>
        </NavLink>
        <NavLink className="side-link" to="/app/settings">
          <Settings size={17} />
          <span>Settings</span>
        </NavLink>
        <button className="side-link side-logout" onClick={signOut}>
          <LogOut size={17} />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
