import React, { useState } from "react";
import { Menu, Search, Bell, Flame, ChevronDown } from "lucide-react";
import { Outlet, Link, useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const navigate=useNavigate();
  const [query,setQuery]=useState("");
  const { user } = useAuth();

  return (
    <div className="app-shell">
      <Sidebar open={open} onClose={() => setOpen(false)} />
      <div className="app-main">
        <header className="topbar">
          <button className="menu-button" onClick={() => setOpen(true)}><Menu size={20} /></button>
          <form className="search-box" onSubmit={e=>{e.preventDefault();navigate("/app/lessons?q="+encodeURIComponent(query));}}><Search size={16}/><input aria-label="Search lessons" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search lessons..."/></form>
          <div className="top-actions">
            
            
            <Link className="top-user" to="/app/profile">
              <div className="avatar">{(user?.name || "A").slice(0,1)}</div>
              <div className="top-user-text"><b>{user?.name || "Alex"}</b><span>Level {user?.level || 1}</span></div>
              <ChevronDown size={15} />
            </Link>
          </div>
        </header>
        <main className="page-content"><Outlet /></main>
      </div>
    </div>
  );
}