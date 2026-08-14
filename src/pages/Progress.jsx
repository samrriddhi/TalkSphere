import React from "react";
import { BarChart3, BookOpen, Brain, Flame, Headphones, Trophy, Zap } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useAuth } from "../context/AuthContext";
import { badges } from "../data/mockData";

export default function Progress() {
  const { user } = useAuth();
  const bars = [30,48,42,65,58,78,92,70,84,64,95,82,100,76];
  return <div>
    <PageHeader eyebrow="ANALYTICS" title="Your progress." description="A clear view of the habits turning into language skill." />
    <div className="stats-grid progress-stats"><div className="stat-card big"><div className="stat-icon"><Zap size={18}/></div><div><span>Total XP</span><strong>{user?.xp || 740}</strong><small>+18% this month</small></div></div><div className="stat-card big"><div className="stat-icon"><BookOpen size={18}/></div><div><span>Lessons</span><strong>{user?.lessonsCompleted || 12}</strong><small>8 hours learning</small></div></div><div className="stat-card big"><div className="stat-icon"><Brain size={18}/></div><div><span>Words learned</span><strong>{user?.vocabularyLearned || 186}</strong><small>24 this week</small></div></div><div className="stat-card big"><div className="stat-icon"><Headphones size={18}/></div><div><span>VR sessions</span><strong>{user?.vrSessions || 8}</strong><small>2.4 hours immersive</small></div></div></div>
    <div className="content-grid two-col"><section className="panel chart-panel"><div className="panel-head"><div><div className="eyebrow">ACTIVITY</div><h3>Learning activity</h3></div><span className="muted">Last 14 sessions</span></div><div className="bar-chart">{bars.map((v,i)=><div key={i} className="bar-col"><div className="bar" style={{height:`${v}%`}}/><span>{i%2===0?i+1:""}</span></div>)}</div></section><section className="panel"><div className="panel-head"><div><div className="eyebrow">SKILL MIX</div><h3>Where you're growing</h3></div></div><div className="skill-row"><span>Vocabulary</span><b>86%</b><i><em style={{width:"86%"}}/></i></div><div className="skill-row"><span>Reading</span><b>74%</b><i><em style={{width:"74%"}}/></i></div><div className="skill-row"><span>Listening</span><b>68%</b><i><em style={{width:"68%"}}/></i></div><div className="skill-row"><span>Speaking</span><b>61%</b><i><em style={{width:"61%"}}/></i></div></section></div>
    <section className="panel badge-panel"><div className="panel-head"><div><div className="eyebrow">ACHIEVEMENTS</div><h3>Badges</h3></div><Trophy size={18}/></div><div className="badges-grid">{badges.map(b=><div className={`badge ${b.unlocked?"unlocked":""}`} key={b.name}><div>{b.icon}</div><b>{b.name}</b><span>{b.unlocked?"Unlocked":"Keep learning"}</span></div>)}</div></section>
  </div>;
}