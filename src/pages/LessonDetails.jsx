import React, { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Volume2 } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function LessonDetails({ notify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshUser,user } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setLesson(null); setStep(0); setDone(false); setError("");
    api.getLessonById(id).then(data => {if(active) setLesson(data.lesson || data);}).catch(e => {if(active) setError(e.message);});
    return () => {active = false;};
  }, [id]);
  const finish = async () => {
    setSaving(true);
    try {
      const result = await api.completeLesson(id);
      setDone(true);
      notify?.(result.xpEarned ? "Lesson complete. +" + result.xpEarned + " XP earned." : "Lesson already completed.");
      await refreshUser();
    } catch(e) {notify?.(e.message, "error");}
    finally {setSaving(false);}
  };
  if (error || !lesson) return <div className="panel"><Link to="/app/lessons">Back to lessons</Link><p>{error || "Loading lesson..."}</p></div>;
  const phrases = lesson.vocabulary?.length ? lesson.vocabulary : [{word:lesson.title,meaning:lesson.content}];
  const phrase = phrases[step];
  const speak = () => {
    if(user?.preferences?.sound===false) return notify?.("Audio is disabled in settings.");
    if (!("speechSynthesis" in window)) return notify?.("Speech unavailable", "error");
    const u = new SpeechSynthesisUtterance(phrase.word);
    u.lang = ({French:"fr-FR",Spanish:"es-ES"})[lesson.language] || "en-US";
    window.speechSynthesis.cancel(); window.speechSynthesis.speak(u);
  };
  return <div>
    <Link className="back-link" to="/app/lessons"><ArrowLeft size={15}/> Back to lessons</Link>
    <div className="lesson-detail-head"><div><div className="chip cyan">{lesson.level} · {lesson.language}</div><h1>{lesson.title}</h1><p>{lesson.description}</p><p>{lesson.content}</p></div><div className="lesson-reward">+50<span>XP</span></div></div>
    <ProgressBar value={done ? 100 : Math.round(step / phrases.length * 100)} label={"Step " + (step+1) + " of " + phrases.length}/>
    <div className="lesson-workspace"><div className="phrase-card"><div className="phrase-number">{step+1}</div><h2>{phrase.word}</h2><p>{phrase.meaning}</p><button className="round-icon" onClick={speak} aria-label="Speak phrase"><Volume2 size={18}/></button></div>
    <div className="lesson-side"><div className="panel"><h3>Vocabulary</h3><div className="word-stack">{phrases.map((p,i)=><span key={i}><b>{p.word}</b><small>{p.meaning}</small></span>)}</div></div><div className="panel"><h3>{done?"Lesson complete":"Say it out loud"}</h3></div></div></div>
    <div className="lesson-controls"><button className="btn btn-ghost" disabled={step===0 || saving || done} onClick={()=>setStep(step-1)}><ArrowLeft size={15}/> Previous</button>{done?<button className="btn btn-primary" onClick={()=>navigate("/app")}>Back to dashboard <Check size={15}/></button>:<button className="btn btn-primary" disabled={saving} onClick={()=>step===phrases.length-1?finish():setStep(step+1)}>{saving?"Saving...":step===phrases.length-1?"Complete lesson":"Next phrase"}<ArrowRight size={15}/></button>}</div>
  </div>;
}
