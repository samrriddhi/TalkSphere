import React, { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Eye,
  Headphones,
  Maximize2,
  MousePointer2,
  Move3d,
  RotateCcw,
  Volume2,
} from "lucide-react";
import { cafe, locale } from "../data/cafe";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";

const DiningRoom = React.lazy(() => import("../components/DiningRoom"));
function Scene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let raf;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const draw = (time) => {
      const w = canvas.clientWidth * devicePixelRatio;
      const h = canvas.clientHeight * devicePixelRatio;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      const W = canvas.clientWidth,
        H = canvas.clientHeight;
      ctx.clearRect(0, 0, W, H);
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#09172a");
      g.addColorStop(0.55, "#0b1220");
      g.addColorStop(1, "#17101d");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);

      // back wall panels
      ctx.fillStyle = "#101f32";
      ctx.fillRect(0, H * 0.16, W, H * 0.48);
      ctx.strokeStyle = "rgba(67,217,255,.12)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += W / 6) {
        ctx.beginPath();
        ctx.moveTo(x, H * 0.16);
        ctx.lineTo(x, H * 0.64);
        ctx.stroke();
      }
      // floor perspective
      ctx.fillStyle = "#17121e";
      ctx.beginPath();
      ctx.moveTo(0, H * 0.64);
      ctx.lineTo(W, H * 0.64);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();
      for (let i = 0; i < 9; i++) {
        const y = H * 0.64 + ((i * i) / (9 * 9)) * H * 0.36;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      for (let x = 0; x < W; x += W / 8) {
        ctx.beginPath();
        ctx.moveTo(W / 2, H * 0.64);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      // counter
      ctx.fillStyle = "#172b40";
      ctx.fillRect(W * 0.68, H * 0.33, W * 0.23, H * 0.22);
      ctx.fillStyle = "#223c53";
      ctx.fillRect(W * 0.65, H * 0.31, W * 0.29, H * 0.035);
      // menu
      ctx.fillStyle = "#d9f8ff";
      ctx.fillRect(W * 0.72, H * 0.12, W * 0.16, H * 0.16);
      ctx.fillStyle = "#07111d";
      ctx.font = `${Math.max(10, W * 0.013)}px Arial`;
      ctx.fillText("MENU", W * 0.78, H * 0.15);
      ctx.fillText("CAFÉ  •  PIZZA", W * 0.735, H * 0.2);
      ctx.fillText("PASTA  •  JUICE", W * 0.735, H * 0.235);
      // tables
      const table = (cx, cy, s) => {
        ctx.fillStyle = "#263f51";
        ctx.beginPath();
        ctx.ellipse(cx, cy, W * 0.085 * s, H * 0.025 * s, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#162838";
        ctx.fillRect(cx - W * 0.01 * s, cy, W * 0.02 * s, H * 0.12 * s);
        [
          [cx - W * 0.07 * s, cy + H * 0.08 * s],
          [cx + W * 0.07 * s, cy + H * 0.08 * s],
        ].forEach(([x, y]) => {
          ctx.fillStyle = "#0d1e2c";
          ctx.fillRect(x - W * 0.025 * s, y, W * 0.05 * s, H * 0.045 * s);
        });
      };
      table(W * 0.28, H * 0.55, 1.2);
      table(W * 0.49, H * 0.45, 0.9);
      // waiter
      const bob = Math.sin(time * 0.003) * 3;
      ctx.fillStyle = "#26cbe8";
      ctx.beginPath();
      ctx.arc(W * 0.57, H * 0.28 + bob, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#152f42";
      ctx.fillRect(W * 0.545, H * 0.32 + bob, W * 0.05, H * 0.13);
      ctx.fillStyle = "#b7effa";
      ctx.fillRect(W * 0.58, H * 0.36 + bob, W * 0.025, H * 0.055);
      // lamp glow
      const glow = ctx.createRadialGradient(
        W * 0.51,
        H * 0.13,
        1,
        W * 0.51,
        H * 0.13,
        W * 0.23,
      );
      glow.addColorStop(0, "rgba(51,211,240,.18)");
      glow.addColorStop(1, "rgba(51,211,240,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);
  return <canvas className="vr-canvas" ref={canvasRef} />;
}

export default function VRExperience({ notify }) {
  const [room, setRoom] = useState(false),
    [feedback, hint] = useState("");
  const [step, setStep] = useState(0);
  const { user } = useAuth();
  const [full, setFull] = useState(false),
    [lang, change] = useState(
      user?.learningLanguage === "Spanish" ? "Spanish" : "French",
    ),
    [hints, toggle] = useState(user?.preferences?.hints !== false),
    [misses, miss] = useState(0);
  const lines = cafe(lang),
    line = lines[step * 2],
    goals = [
      "Request a table",
      "Ask for the menu",
      "Order a pizza",
      "Order water",
      "Ask for the bill",
    ];
  const options =
    step === 5
      ? []
      : [step, (step + 1) % 5, (step + 3) % 5].sort((a, b) =>
          lines[2 * a + 1].text.localeCompare(lines[2 * b + 1].text),
        );
  function pick(i) {
    if (i === step) {
      listen(lines[2 * i + 1].text);
      hint("");
      setStep(step + 1);
    } else {
      miss(misses + 1);
      hint("Retry · " + goals[step]);
      notify(lines[2 * i + 1].hint + " Try again.", "error");
    }
  }
  function reset() {
    hint("");
    setStep(0);
    miss(0);
  }
  function listen(text) {
    if (!window.speechSynthesis) return notify("Playback unavailable", "error");
    const u = new SpeechSynthesisUtterance(text);
    u.lang = locale(lang);
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  return (
    <div className={full ? "vr-page fullscreen-vr" : "vr-page"}>
      {!user && (
        <Link className="btn btn-ghost" to="/">
          ← Home
        </Link>
      )}
      <PageHeader
        eyebrow="CONVERSATION LAB"
        title={lang === "Spanish" ? "Dinner in Madrid" : "Dinner in Paris"}
        description="Listen to the waiter and choose a reply for each task."
      />
      <div className="vr-workspace">
        <div className="vr-scene">
          {room ? (
            <React.Suspense fallback={<p>Loading dining room…</p>}>
              <DiningRoom
                close={() => setRoom(false)}
                items={[
                  line.text,
                  ...(step < 5
                    ? options.map((i) => lines[i * 2 + 1].text)
                    : ["Play again", "", ""]),
                  feedback || goals[step] || "Dinner complete",
                ]}
                select={(i) => {
                  if (i === 0 || i === 4) listen(line.text);
                  else if (step === 5) reset();
                  else pick(options[i - 1]);
                }}
              />
            </React.Suspense>
          ) : (
            <Scene />
          )}
          <div className="vr-overlay top-right">
            <button aria-label="Toggle focus" onClick={() => setFull(!full)}>
              <Maximize2 size={16} />
            </button>
            <button aria-label="Restart" onClick={reset}>
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
        <aside className="vr-panel">
          {!room && (
            <button className="btn btn-primary" onClick={() => setRoom(true)}>
              3D dining room · VR
            </button>
          )}
          <div className="leader-tabs">
            {["French", "Spanish"].map((l) => (
              <button
                key={l}
                className={lang === l ? "active" : ""}
                onClick={() => {
                  change(l);
                  reset();
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="eyebrow">
            {step}/5 · {goals[step] || "Dinner complete"}
          </div>
          <div className="dialogue">
            <div className="speaker">
              <button
                className="npc-avatar"
                aria-label="Listen"
                onClick={() => listen(line.text)}
              >
                <Volume2 size={18} />
              </button>
              <div>
                <small>WAITER</small>
                <p>{line.text}</p>
                {hints && <small>{line.hint}</small>}
              </div>
            </div>
            {step < 5 ? (
              <div className="dialogue-options">
                {options.map((i) => {
                  const reply = lines[i * 2 + 1];
                  return (
                    <button key={i} onClick={() => pick(i)}>
                      <span>
                        {reply.text}
                        {hints && (
                          <>
                            <br />
                            <small>{reply.hint}</small>
                          </>
                        )}
                      </span>
                      <ChevronRight size={15} />
                    </button>
                  );
                })}
              </div>
            ) : (
              <>
                <h3>5 tasks complete · {misses} retries</h3>
                <button className="btn btn-primary" onClick={reset}>
                  Play again
                </button>
              </>
            )}
          </div>
          <button className="btn btn-ghost" onClick={() => toggle(!hints)}>
            {hints ? "Hide" : "Show"} translations
          </button>
        </aside>
      </div>
    </div>
  );
}
