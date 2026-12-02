import React, { useEffect, useRef, useState } from "react";
import { Mic, Mic2, RotateCcw, Volume2 } from "lucide-react";
import {useAuth} from "../context/AuthContext";
import PageHeader from "../components/PageHeader";

export default function Pronunciation({ notify }) {
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState("");
  const recognitionRef = useRef(null);
  const {user}=useAuth();
  const spanish=user?.learningLanguage==="Spanish";
  const target=spanish?"Hola, ¿cómo estás?":"Bonjour, comment allez-vous ?";
  const locale=spanish?"es-ES":"fr-FR";
  const [score,setScore]=useState(null);
  useEffect(()=>()=>recognitionRef.current?.abort(),[]);

  const speak = () => {
    if(user?.preferences?.sound===false)return notify?.("Audio disabled in settings.");
    if ("speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(target);
      utter.lang = locale;
      window.speechSynthesis.speak(utter);
    } else notify?.("Speech synthesis is not supported in this browser.", "error");
  };

  const start = () => {
    if(listening)return;
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      notify?.("Speech recognition is not supported here. Try Chrome or Edge.", "error");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = locale;
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => { setListening(false); notify?.("Microphone recognition could not start.", "error"); };
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setResult(text);
      const a = target.toLowerCase().replace(/[?.!,]/g, "");
      const b = text.toLowerCase().replace(/[?.!,]/g, "");
      const aw = new Set(a.split(/\s+/));
      const bw = new Set(b.split(/\s+/));
      const common = [...aw].filter(x => bw.has(x)).length;
      const accuracy = Math.round((common / aw.size) * 100);
      setScore(accuracy);
    };
    recognitionRef.current = recognition;
    try {recognition.start();} catch(e){setListening(false);notify?.(e.message,"error");}
  };

  return <div>
    <PageHeader eyebrow="PRONUNCIATION LAB" title="Train your voice." description="Listen, speak and compare your result using browser-native speech tools." />
    <div className="pronunciation-layout">
      <div className="pronunciation-card panel"><div className="eyebrow">TARGET PHRASE</div><h2>“{target}”</h2><button className="listen-button" onClick={speak}><Volume2 size={18}/> Listen</button><div className="mic-zone"><div className={`mic-orb ${listening ? "listening" : ""}`}><Mic2 size={32}/></div><button className="btn btn-primary" disabled={listening} onClick={start}><Mic size={16}/><span>{listening ? "Listening..." : "Start speaking"}</span></button><small>Microphone access may be required. Speech Recognition support varies by browser.</small></div></div>
      <div className="panel feedback-card"><div className="eyebrow">YOUR RESULT</div>{result ? <><div className="score-big">{score}<span>%</span></div><h3>Recognized word match</h3><p className="recognized">“{result}”</p><p>This is a transcript word comparison, not an accent or pronunciation assessment.</p><button className="text-link-button" onClick={()=>setResult("")}><RotateCcw size={14}/> Try again</button></> : <div className="empty-feedback"><Mic size={28}/><h3>Your feedback will appear here.</h3><p>Speak the target phrase and TalkSphere will compare the recognized words.</p></div>}</div>
    </div>
  </div>;
}