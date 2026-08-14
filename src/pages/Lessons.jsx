import React, { useState } from "react";
import { ArrowRight, Clock3, Search } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { lessons } from "../data/mockData";

export default function Lessons() {
  const [level, setLevel] = useState("All");
  const [query, setQuery] = useState("");
  const filtered = lessons.filter(l => (level === "All" || l.level === level) && l.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <div>
      <PageHeader eyebrow="LESSON LIBRARY" title="Learn in context." description="Short, practical lessons designed around real conversations." />
      <div className="toolbar"><div className="search-box large"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search lessons..." /></div><div className="filter-tabs">{["All","Beginner","Elementary","Intermediate"].map(x => <button key={x} onClick={() => setLevel(x)} className={level === x ? "active" : ""}>{x}</button>)}</div></div>
      <div className="lesson-grid full">{filtered.map(l => <Link to={`/app/lessons/${l.id}`} className="lesson-card detailed" key={l.id}><div className="lesson-thumb">{l.icon}</div><div className="chip">{l.level}</div><h3>{l.title}</h3><p>{l.description}</p><div className="lesson-progress"><div style={{width:`${l.progress}%`}}/></div><div className="lesson-meta"><span><Clock3 size={14}/> {l.duration}</span><b>+{l.xp} XP <ArrowRight size={14}/></b></div></Link>)}</div>
    </div>
  );
}