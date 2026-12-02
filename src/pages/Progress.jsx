import React,{useEffect,useState} from "react";
import {Link} from "react-router-dom";
import {Zap,BookOpen,Brain,Trophy} from "lucide-react";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import {useAuth} from "../context/AuthContext";
import {api} from "../services/api";
export default function Progress(){
 const {user}=useAuth();
 const [data,setData]=useState(null),[error,setError]=useState("");
 useEffect(()=>{let active=true;api.getProgress().then(p=>{if(active)setData(p);}).catch(e=>{if(active)setError(e.message);});return()=>{active=false;};},[]);
 const stats=data?.stats;
 return <div><PageHeader eyebrow="ANALYTICS" title="Your progress." description="Your actual learning activity and achievements."/>
 {error&&<p role="alert">{error}</p>}{!data&&!error&&<p>Loading progress...</p>}
 <div className="stats-grid progress-stats"><StatCard icon={<Zap size={18}/>} label="Total XP" value={user?.xp??0}/><StatCard icon={<BookOpen size={18}/>} label="Lessons completed" value={stats?.lessonsCompleted??"—"}/><StatCard icon={<Brain size={18}/>} label="Known words" value={user?.knownWords?.length??0}/><StatCard icon={<Trophy size={18}/>} label="Quiz accuracy" value={stats?.quizAccuracy==null?"—":stats.quizAccuracy+"%"}/></div>
 <section className="panel"><h3>Completed lessons</h3>{data?.progress?.filter(p=>p.completed&&p.lesson).map(p=><div className="activity-row" key={p._id}><Link to={"/app/lessons/"+p.lesson._id}>{p.lesson.title}</Link><strong>100% · +{p.xpEarned} XP</strong></div>)}{data&&!stats?.lessonsCompleted&&<p>No completed lessons yet. <Link to="/app/lessons">Start a lesson</Link></p>}</section>
 <section className="panel"><h3>Learning history</h3>{data?.activity?.map((a,i)=><div className="activity-row" key={i}><div><b>{a.title}</b><span>{a.type} · {new Date(a.date).toLocaleString()}</span></div><strong>+{a.xp} XP</strong></div>)}{data&&!data.activity.length&&<p>Your activity will appear here after your first lesson or quiz.</p>}</section></div>;
}
