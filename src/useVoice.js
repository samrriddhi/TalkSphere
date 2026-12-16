import { useState, useRef, useEffect } from "react";
import { locale } from "./data/cafe";
export function useVoice(lang, onText) {
  const [listening, set] = useState(false),
    [error, fail] = useState("");
  const active = useRef(null);
  useEffect(
    () => () => {
      const rec = active.current;
      active.current = null;
      rec?.abort();
      window.speechSynthesis?.cancel();
    },
    [],
  );
  function start() {
    if (active.current) {
      active.current.stop();
      return;
    }
    fail("");
    const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Speech)
      return fail(
        "Voice input is unavailable in this browser. Try Chrome or type below.",
      );
    try {
      window.speechSynthesis?.cancel();
      const r = new Speech();
      active.current = r;
      r.lang = locale(lang);
      r.onresult = (e) => {
        if (active.current === r) onText(e.results[0][0].transcript);
      };
      r.onerror = (e) => {
        if (active.current === r)
          fail(
            {
              "not-allowed": "Allow microphone access in site settings.",
              "no-speech": "No speech detected. Try again.",
              "audio-capture": "Check your microphone.",
              network: "Browser recognition service unavailable.",
            }[e.error] || "Could not transcribe. Try typing instead.",
          );
      };
      r.onend = () => {
        if (active.current === r) {
          active.current = null;
          set(false);
        }
      };
      set(true);
      r.start();
    } catch {
      active.current = null;
      set(false);
      fail("Could not start voice input. Type below instead.");
    }
  }
  function play(text, rate = 1) {
    if (!window.speechSynthesis) return fail("Playback unavailable.");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = locale(lang);
    u.rate = rate;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  return { listening, error, start, play };
}
