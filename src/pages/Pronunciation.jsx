import { phrases as practice } from "../data/mockData";
import Recorder from "../components/Recorder";
import React, { useState } from "react";
import { Mic, Mic2, RotateCcw, Volume2 } from "lucide-react";
import { match } from "../data/match";
import { useVoice } from "../useVoice";
import { cafe } from "../data/cafe";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";

export default function Pronunciation({ notify }) {
  const { user } = useAuth();
  const lang = user.learningLanguage;
  const [result, setResult] = useState("");
  const [recording, setRecording] = useState(false);
  const voice = useVoice(lang, setResult);
  const { listening, start } = voice;
  const [index, next] = useState(0);
  const phrases = cafe(lang)
    .filter((_, i) => i % 2)
    .concat(practice(lang).map((v) => ({ text: v.word, hint: v.translation })));
  const target = phrases[index].text;
  const speak = () => voice.play(target);
  return (
    <div>
      <PageHeader
        eyebrow="PRONUNCIATION LAB"
        title="Train your voice."
        description="Listen, speak and compare your result using browser-native speech tools."
      />
      <div className="pronunciation-layout">
        <div className="pronunciation-card panel">
          <div className="eyebrow">
            TARGET PHRASE · {index + 1}/{phrases.length}
          </div>
          <h2>“{target}”</h2>
          <p>{phrases[index].hint}</p>
          <button
            disabled={listening || recording}
            className="btn btn-ghost"
            onClick={() => {
              next((index + 1) % phrases.length);
              setResult("");
            }}
          >
            Next phrase
          </button>
          <button
            disabled={listening || recording}
            className="listen-button"
            onClick={speak}
          >
            <Volume2 size={18} /> Listen
          </button>
          <button
            className="listen-button"
            disabled={listening || recording}
            onClick={() => voice.play(target, 0.65)}
          >
            Slow playback
          </button>
          <div className="mic-zone">
            {voice.error && <p role="alert">{voice.error}</p>}
            <div className={`mic-orb ${listening ? "listening" : ""}`}>
              <Mic2 size={32} />
            </div>
            <button
              className="btn btn-primary"
              disabled={recording}
              onClick={start}
            >
              <Mic size={16} />
              <span>{listening ? "Stop listening" : "Start speaking"}</span>
            </button>
            <small>
              Your browser may send audio to its recognition service. You can
              also type what you hear.
            </small>
            <Recorder
              key={index}
              disabled={listening}
              onRecording={setRecording}
            />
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
              <button
                className="text-link-button"
                disabled={listening || recording}
              >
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
              <div>
                {target.split(" ").map((word, i) => (
                  <span
                    key={i}
                    style={{
                      color:
                        match(word, result.split(/\s+/)[i] || "") === 100
                          ? "#61efd4"
                          : "#ffbd87",
                    }}
                  >
                    {word}{" "}
                  </span>
                ))}
              </div>
              <small>Orange words differ at this position.</small>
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
