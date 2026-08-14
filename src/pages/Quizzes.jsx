import React, { useMemo, useState } from "react";
import { ArrowRight, Check, RotateCcw, Trophy, X } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { quizQuestions } from "../data/mockData";

export default function Quizzes({ notify }) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const complete = answers.length === quizQuestions.length;
  const score = useMemo(() => answers.filter((x,i)=>x===quizQuestions[i].answer).length, [answers]);

  if (!started) return (
    <div><PageHeader eyebrow="QUIZZES" title="Test what you know." description="Short challenges that turn learning into active recall." />
      <div className="quiz-types"><div className="quiz-type active"><div className="feature-icon"><Trophy size={20}/></div><span>MIXED QUIZ</span><h2>French Foundations</h2><p>4 questions covering greetings, vocabulary and basic grammar.</p><div className="quiz-meta">4 questions · ~4 min · +30 XP</div><button className="btn btn-primary" onClick={()=>setStarted(true)}><span>Start quiz</span><ArrowRight size={15}/></button></div>
      <div className="quiz-type"><span>COMING NEXT</span><h2>Translation Lab</h2><p>Translate phrases from context and build conversational accuracy.</p><div className="quiz-meta">10 questions · ~8 min</div></div>
      <div className="quiz-type"><span>COMING NEXT</span><h2>Listening Sprint</h2><p>Listen, understand and select the phrase you heard.</p><div className="quiz-meta">8 questions · ~6 min</div></div></div>
    </div>
  );

  if (complete) return (
    <div className="result-screen panel"><div className="result-icon"><Trophy size={30}/></div><div className="eyebrow">QUIZ COMPLETE</div><h1>{score}/{quizQuestions.length}</h1><h2>{score >= 3 ? "Excellent work." : "Keep practicing."}</h2><p>You answered {score} questions correctly and earned +30 XP.</p><button className="btn btn-primary" onClick={()=>{setStarted(false);setAnswers([]);setIndex(0);setSelected(null)}}><RotateCcw size={15}/><span>Try again</span></button></div>
  );

  const q = quizQuestions[index];
  const choose = (i) => setSelected(i);
  const submit = () => {
    if (selected === null) return;
    setAnswers([...answers, selected]);
    setSelected(null);
    if (index < quizQuestions.length - 1) setIndex(index + 1);
    else notify?.("Quiz result saved locally.");
  };

  return <div><div className="quiz-top"><div><div className="eyebrow">QUESTION {index+1} / {quizQuestions.length}</div><h1>French Foundations</h1></div><span>+30 XP</span></div><div className="quiz-progress"><div style={{width:`${((index)/quizQuestions.length)*100}%`}}/></div><div className="question-card panel"><h2>{q.question}</h2><div className="option-list">{q.options.map((o,i)=><button key={o} onClick={()=>choose(i)} className={selected===i?"selected":""}><span className="option-letter">{String.fromCharCode(65+i)}</span>{o}{selected===i && <Check size={17}/>}</button>)}</div><button className="btn btn-primary" disabled={selected===null} onClick={submit}><span>{index === quizQuestions.length-1 ? "Finish quiz" : "Check answer"}</span><ArrowRight size={15}/></button></div></div>;
}