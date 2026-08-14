import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Check, Volume2 } from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import ProgressBar from "../components/ProgressBar";
import { lessons } from "../data/mockData";

const phrases = [
  ["Bonjour !", "Hello!"],
  ["Comment allez-vous ?", "How are you?"],
  ["Je m'appelle Alex.", "My name is Alex."],
  ["Enchanté de vous rencontrer.", "Nice to meet you."]
];

export default function LessonDetails({ notify }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const lesson = lessons.find(x => x.id === Number(id)) || lessons[0];
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const finish = () => {
    setDone(true);
    notify?.(`Lesson complete. +${lesson.xp} XP earned.`);
  };

  return (
    <div>
      <Link className="back-link" to="/app/lessons"><ArrowLeft size={15}/> Back to lessons</Link>
      <div className="lesson-detail-head"><div><div className="chip cyan">{lesson.level}</div><h1>{lesson.title}</h1><p>{lesson.description}</p></div><div className="lesson-reward">+{lesson.xp}<span>XP</span></div></div>
      <ProgressBar value={done ? 100 : Math.round(((step + 1) / phrases.length) * 100)} label={`Step ${Math.min(step+1, phrases.length)} of ${phrases.length}`} />
      <div className="lesson-workspace">
        <div className="phrase-card">
          <div className="phrase-number">0{step + 1}</div>
          <div className="eyebrow">PHRASE</div>
          <h2>{phrases[step][0]}</h2>
          <p>{phrases[step][1]}</p>
          <button className="round-icon" onClick={() => notify?.("Audio preview is ready in the browser.")}><Volume2 size={18}/></button>
        </div>
        <div className="lesson-side">
          <div className="panel"><div className="eyebrow">VOCABULARY</div><h3>Words to notice</h3><div className="word-stack"><span><b>Bonjour</b><small>Hello</small></span><span><b>Comment</b><small>How</small></span><span><b>Enchanté</b><small>Nice to meet</small></span></div></div>
          <div className="panel"><div className="eyebrow">CHECKPOINT</div><h3>{done ? "Great work." : "Say it out loud."}</h3><p>{done ? "You've completed this lesson." : "Read the phrase, then practice saying it naturally."}</p></div>
        </div>
      </div>
      <div className="lesson-controls">
        <button className="btn btn-ghost" disabled={step === 0} onClick={() => setStep(Math.max(0, step-1))}><ArrowLeft size={15}/><span>Previous</span></button>
        {!done ? <button className="btn btn-primary" onClick={() => step === phrases.length - 1 ? finish() : setStep(step+1)}><span>{step === phrases.length - 1 ? "Complete lesson" : "Next phrase"}</span><ArrowRight size={15}/></button> : <button className="btn btn-primary" onClick={() => navigate("/app")}><span>Back to dashboard</span><Check size={15}/></button>}
      </div>
    </div>
  );
}