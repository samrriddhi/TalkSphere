import React, { useState } from "react";
import { Flame, Trophy, Zap } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { leaderboard } from "../data/mockData";
import { useAuth } from "../context/AuthContext";

export default function Leaderboard() {
  const [range,setRange]=useState("Weekly");
  const { user } = useAuth();
  return <div>
    <PageHeader eyebrow="LEADERBOARD" title="Find your place." description="Friendly competition for a little extra momentum." />
    <div className="leader-tabs">{["Weekly","Monthly","All Time"].map(x=><button className={range===x?"active":""} onClick={()=>setRange(x)} key={x}>{x}</button>)}</div>
    <div className="podium">{leaderboard.slice(0,3).map((p,i)=><div className={`podium-card p${i+1}`} key={p.username}><div className="rank-medal">{i===0?"01":i===1?"02":"03"}</div><div className="leader-avatar">{p.name[0]}</div><b>{p.name}</b><span>@{p.username}</span><strong>{p.xp.toLocaleString()} XP</strong></div>)}</div>
    <div className="panel leaderboard-table"><div className="table-head"><span>Rank</span><span>Speaker</span><span>Level</span><span>Streak</span><span>XP</span></div>{leaderboard.map(p=><div className={`table-row ${p.username===user?.username?"me":""}`} key={p.username}><b>#{p.rank}</b><div className="speaker-cell"><span className="leader-avatar small">{p.name[0]}</span><span><b>{p.name}</b><small>@{p.username}</small></span></div><span>Level {p.level}</span><span><Flame size={14}/> {p.streak} days</span><strong>{p.xp.toLocaleString()} <Zap size={13}/></strong></div>)}</div>
  </div>;
}