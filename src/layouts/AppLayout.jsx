import React, { useState } from "react";
import { Menu, Search, Bell, Flame, ChevronDown } from "lucide-react";
import { Outlet } from "react-router-dom";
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
          <button className="menu-button" onClick={() => setOpen(true)}><Menu size={20} /></button>
          <div className="search-box"><Search size={16} /><input placeholder="Search lessons, words, topics..." /></div>
          <div className="top-actions">
            <div className="streak-pill"><Flame size={15} /> {user?.streak ?? 0} day streak</div>
            <button className="icon-button"><Bell size={18} /><span className="notification-dot" /></button>
            <div className="top-user">
              <div className="avatar">{(user?.name || "A").slice(0,1)}</div>
              <div className="top-user-text"><b>{user?.name || "Alex"}</b><span>Level {user?.level || 1}</span></div>
              <ChevronDown size={15} />
            </div>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}