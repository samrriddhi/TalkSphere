import React from "react";
import { ArrowRight, BookOpen, Brain, Flame, Headphones, Mic2, Play, Trophy, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import ProgressBar from "../components/ProgressBar";
import StatCard from "../components/StatCard";
import { useAuth } from "../context/AuthContext";
import { activity, lessons } from "../data/mockData";

export default function Dashboard({ notify }) {
  const { user } = useAuth();
  const nextLesson = lessons[1];
  const xpToday = 35;
  const goal = 50;

  return (
    <div>
      <PageHeader eyebrow="YOUR ORBIT" title={`Welcome back, ${user?.name?.split(" ")[0] || "Alex"}.`} description={`Keep your momentum going. You're learning ${user?.learningLanguage || "French"} today.`} action={<Link to="/app/vr" className="btn btn-primary"><Headphones size={16}/><span>Enter VR</span></Link>} />

      <div className="hero-dashboard">
        <div className="continue-card">
          <div className="continue-top"><span className="chip cyan">CONTINUE LEARNING</span><span>{nextLesson.duration}</span></div>
          <div><div className="lesson-number">{nextLesson.icon}</div><h2>{nextLesson.title}</h2><p>{nextLesson.description}</p></div>
          <ProgressBar value={nextLesson.progress} label="Lesson progress" />
          <Link className="btn btn-primary" to={`/app/lessons/${nextLesson.id}`}><span>Continue lesson</span><ArrowRight size={16}/></Link>
        </div>
        <div className="goal-card">
          <div className="card-title-row"><span>Today's goal</span><Zap size={18}/></div>
          <div className="goal-ring"><div><strong>{xpToday}</strong><span>/ {goal} XP</span></div></div>
          <p>15 XP to go. A quick quiz will get you there.</p>
          <Link to="/app/quizzes" className="text-link">Take a quiz <ArrowRight size={14}/></Link>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard icon={<Zap size={18}/>} label="Total XP" value={user?.xp ?? 740} note="+120 this week" />
        <StatCard icon={<Trophy size={18}/>} label="Level" value={user?.level ?? 4} note="Next: 1,000 XP" />
        <StatCard icon={<BookOpen size={18}/>} label="Lessons" value={user?.lessonsCompleted ?? 12} note="3 this week" />
        <StatCard icon={<Brain size={18}/>} label="Vocabulary" value={user?.vocabularyLearned ?? 186} note="+24 this week" />
        <StatCard icon={<Flame size={18}/>} label="Streak" value={`${user?.streak ?? 7} days`} note="Personal best: 12" />
        <StatCard icon={<Mic2 size={18}/>} label="Quiz accuracy" value={`${user?.quizAccuracy ?? 92}%`} note="Excellent" />
      </div>

      <div className="content-grid two-col">
        <section className="panel">
          <div className="panel-head"><div><div className="eyebrow">RECENT ACTIVITY</div><h3>Keep the momentum</h3></div><Link className="text-link" to="/app/progress">View all <ArrowRight size={14}/></Link></div>
          <div className="activity-list">{activity.map((item, i) => (
            <div className="activity-row" key={i}><div className={`activity-icon ${item.type}`}>{item.type === "lesson" ? <BookOpen size={16}/> : item.type === "vocab" ? <Brain size={16}/> : item.type === "quiz" ? <Trophy size={16}/> : <Headphones size={16}/>}</div><div><b>{item.title}</b><span>{item.meta}</span></div><strong>{item.xp}</strong></div>
          ))}</div>
        </section>
        <section className="panel">
          <div className="panel-head"><div><div className="eyebrow">UP NEXT</div><h3>Build your streak</h3></div></div>
          <div className="mini-calendar">{["M","T","W","T","F","S","S"].map((d,i)=><div key={i} className={`day ${i < 5 ? "done" : i === 5 ? "today" : ""}`}><span>{d}</span><i>{i < 5 ? "✓" : i === 5 ? "•" : ""}</i></div>)}</div>
          <div className="streak-callout"><Flame size={21}/><div><b>7 day streak</b><span>Come back tomorrow to make it 8.</span></div></div>
          <button className="btn btn-ghost btn-full" onClick={() => notify?.("Nice. Your next session is ready.")}><Play size={14}/><span>Start a 10-minute session</span></button>
        </section>
      </div>
    </div>
  );
}