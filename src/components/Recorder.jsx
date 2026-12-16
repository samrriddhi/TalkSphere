import React, { useEffect, useState, useRef } from "react";
export default function Recorder({ disabled, onRecording }) {
  const [clip, save] = useState(""),
    [error, fail] = useState(""),
    [status, set] = useState("idle");
  const current = useRef(null);
  useEffect(
    () => () => {
      const s = current.current;
      current.current = null;
      s?.release?.();
    },
    [],
  );
  useEffect(
    () => () => {
      if (clip) URL.revokeObjectURL(clip);
    },
    [clip],
  );
  async function record() {
    if (current.current) {
      current.current.release?.();
      return;
    }
    const session = {};
    current.current = session;
    set("starting");
    onRecording(true);
    fail("");
    save("");
    let timer;
    try {
      window.speechSynthesis?.cancel();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const stop = () => stream.getTracks().forEach((t) => t.stop());
      session.release = stop;
      if (current.current !== session) {
        stop();
        return;
      }
      const recorder = new MediaRecorder(stream),
        chunks = [];
      session.release = () => {
        clearTimeout(timer);
        if (recorder.state !== "inactive") recorder.stop();
        stop();
      };
      recorder.ondataavailable = (e) => {
        if (e.data.size) chunks.push(e.data);
      };
      recorder.onstop = () => {
        stop();
        clearTimeout(timer);
        if (current.current !== session) return;
        if (chunks.length)
          save(
            URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType })),
          );
        else fail("No audio captured. Try again.");
        current.current = null;
        set("idle");
        onRecording(false);
      };
      recorder.start();
      set("recording");
      timer = setTimeout(session.release, 20000);
    } catch {
      session.release?.();
      if (current.current === session) {
        current.current = null;
        set("idle");
        onRecording(false);
        fail("Check microphone permission and browser recording support.");
      }
    }
  }
  return (
    <div className="recorder">
      <button
        className="btn btn-ghost"
        disabled={disabled || status === "starting"}
        onClick={record}
      >
        {status === "idle"
          ? "Record for playback"
          : status === "starting"
            ? "Waiting for microphone…"
            : "Stop recording"}
      </button>
      <small>Up to 20 seconds. Recording stays in this tab.</small>
      {clip && (
        <>
          <audio controls src={clip} />
          <button className="text-link-button" onClick={() => save("")}>
            Discard recording
          </button>
        </>
      )}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
