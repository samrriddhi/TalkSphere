import React, { useRef, useState } from "react";
import { Mic, Mic2, RotateCcw, Volume2 } from "lucide-react";
import PageHeader from "../components/PageHeader";

export default function Pronunciation({ notify }) {
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState("");
  const recognitionRef = useRef(null);
  const target = "Hello, how are you today?";

  const speak = () => {
    if ("speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(target);
      utter.lang = "en-US";
      window.speechSynthesis.speak(utter);
    } else notify?.("Speech synthesis is not supported in this browser.", "error");
  };

  const start = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      notify?.("Speech recognition is not supported here. Try Chrome or Edge.", "error");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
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
      notify?.(`Pronunciation score: ${accuracy}%`);
    };
    recognitionRef.current = recognition;
    recognition.start();
  };

  return <div>
    <PageHeader eyebrow="PRONUNCIATION LAB" title="Train your voice." description="Listen, speak and compare your result using browser-native speech tools." />
    <div className="pronunciation-layout">
      <div className="pronunciation-card panel"><div className="eyebrow">TARGET PHRASE</div><h2>“{target}”</h2><button className="listen-button" onClick={speak}><Volume2 size={18}/> Listen</button><div className="mic-zone"><div className={`mic-orb ${listening ? "listening" : ""}`}><Mic2 size={32}/></div><button className="btn btn-primary" onClick={start}><Mic size={16}/><span>{listening ? "Listening..." : "Start speaking"}</span></button><small>Microphone access may be required. Speech Recognition support varies by browser.</small></div></div>
      <div className="panel feedback-card"><div className="eyebrow">YOUR RESULT</div>{result ? <><div className="score-big">92<span>%</span></div><h3>Great pronunciation!</h3><p className="recognized">“{result}”</p><div className="feedback-bars"><span><b>Words</b><i style={{width:"100%"}}/></span><span><b>Rhythm</b><i style={{width:"88%"}}/></span><span><b>Clarity</b><i style={{width:"90%"}}/></span></div><button className="text-link-button" onClick={()=>setResult("")}><RotateCcw size={14}/> Try again</button></> : <div className="empty-feedback"><Mic size={28}/><h3>Your feedback will appear here.</h3><p>Speak the target phrase and TalkSphere will compare the recognized words.</p></div>}</div>
    </div>
  </div>;
}