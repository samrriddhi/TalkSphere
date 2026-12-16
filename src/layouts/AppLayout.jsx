import React, { useState } from "react";
import { Menu, Search, Bell, Flame, ChevronDown } from "lucide-react";
import { Outlet, Link } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();

  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="app-main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setOpen(true)}>
            <Menu size={20} />
          </button>
          <form action="/app/lessons" className="search-box">
            <Search size={16} />
            <input name="q" placeholder="Search lessons and topics…" />
          </form>
          <div className="top-actions">
            <Link className="streak-pill" to="/app/progress">
              {user.xp} XP
            </Link>
            <Link to="/app/profile" className="top-user">
              <div className="avatar">{(user?.name || "A").slice(0, 1)}</div>
              <div className="top-user-text">
                <b>{user?.name || "Alex"}</b>
                <span>Level {user?.level || 1}</span>
              </div>
              <ChevronDown size={15} />
            </Link>
          </div>
        </header>
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
