import React, { useRef, useState } from "react";
import { Mic, Mic2, RotateCcw, Volume2 } from "lucide-react";
import { match } from "../data/match";
import { cafe, locale } from "../data/cafe";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";

export default function Pronunciation({ notify }) {
  const [listening, setListening] = useState(false);
  const [result, setResult] = useState("");
  const recognitionRef = useRef(null);
  const { user } = useAuth();
  const lang = user.learningLanguage;
  const [index, next] = useState(0);
  const phrases = cafe(lang).filter((_, i) => i % 2);
  const target = phrases[index].text;
  React.useEffect(
    () => () => {
      recognitionRef.current?.abort();
    },
    [],
  );

  const speak = () => {
    if ("speechSynthesis" in window) {
      const utter = new SpeechSynthesisUtterance(target);
      utter.lang = locale(lang);
      window.speechSynthesis.speak(utter);
    } else
      notify?.("Speech synthesis is not supported in this browser.", "error");
  };

  const start = () => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      notify?.(
        "Speech recognition is not supported here. Try Chrome or Edge.",
        "error",
      );
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = locale(lang);
    recognition.interimResults = false;
    recognition.onstart = () => setListening(true);
    recognition.onend = () => setListening(false);
    recognition.onerror = () => {
      setListening(false);
      notify?.("Microphone recognition could not start.", "error");
    };
    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;
      setResult(text);
    };
    recognitionRef.current = recognition;
    try {
      setListening(true);
      recognition.start();
    } catch {
      setListening(false);
      notify("Could not start microphone", "error");
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow="PRONUNCIATION LAB"
        title="Train your voice."
        description="Listen, speak and compare your result using browser-native speech tools."
      />
      <div className="pronunciation-layout">
        <div className="pronunciation-card panel">
          <div className="eyebrow">TARGET PHRASE</div>
          <h2>“{target}”</h2>
          <p>{phrases[index].hint}</p>
          <button
            disabled={listening}
            className="btn btn-ghost"
            onClick={() => {
              next((index + 1) % phrases.length);
              setResult("");
            }}
          >
            Next phrase
          </button>
          <button
            disabled={listening}
            className="listen-button"
            onClick={speak}
          >
            <Volume2 size={18} /> Listen
          </button>
          <div className="mic-zone">
            <div className={`mic-orb ${listening ? "listening" : ""}`}>
              <Mic2 size={32} />
            </div>
            <button
              className="btn btn-primary"
              disabled={listening}
              onClick={start}
            >
              <Mic size={16} />
              <span>{listening ? "Listening..." : "Start speaking"}</span>
            </button>
            <small>
              Your browser may send audio to its recognition service. You can
              also type what you hear.
            </small>
            <form
              className="search-box"
              onSubmit={(e) => {
                e.preventDefault();
                setResult(e.target.elements.phrase.value.trim());
                e.target.reset();
              }}
            >
              <input
                name="phrase"
                required
                maxLength={200}
                placeholder="Type the phrase"
              />
              <button className="text-link-button" disabled={listening}>
                Check
              </button>
            </form>
          </div>
        </div>
        <div className="panel feedback-card">
          <div className="eyebrow">YOUR RESULT</div>
          {result ? (
            <>
              <div className="score-big">
                {match(target, result)}
                <span>%</span>
              </div>
              <h3>Word match</h3>
              <p className="recognized">“{result}”</p>
              <p>
                Compare the words and their order. This score does not measure
                your accent.
              </p>
              <button
                className="text-link-button"
                onClick={() => setResult("")}
              >
                <RotateCcw size={14} /> Try again
              </button>
            </>
          ) : (
            <div className="empty-feedback">
              <Mic size={28} />
              <h3>Your feedback will appear here.</h3>
              <p>
                Speak the target phrase and TalkSphere will compare the
                recognized words.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
