import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, ChevronRight, Eye, Headphones, Maximize2, MousePointer2, Move3d, RotateCcw, Volume2 } from "lucide-react";
import { vrDialogue } from "../data/mockData";
import PageHeader from "../components/PageHeader";

function Scene() {
  const canvasRef = useRef(null);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let raf;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const draw = () => {
      const w = canvas.clientWidth * devicePixelRatio;
      const h = canvas.clientHeight * devicePixelRatio;
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
      const W = canvas.clientWidth, H = canvas.clientHeight;
      ctx.clearRect(0,0,W,H);
      const g = ctx.createLinearGradient(0,0,0,H);
      g.addColorStop(0,"#09172a"); g.addColorStop(0.55,"#0b1220"); g.addColorStop(1,"#17101d");
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);

      // back wall panels
      ctx.fillStyle="#101f32"; ctx.fillRect(0,H*.16,W,H*.48);
      ctx.strokeStyle="rgba(67,217,255,.12)"; ctx.lineWidth=1;
      for(let x=0;x<W;x+=W/6){ctx.beginPath();ctx.moveTo(x,H*.16);ctx.lineTo(x,H*.64);ctx.stroke();}
      // floor perspective
      ctx.fillStyle="#17121e"; ctx.beginPath(); ctx.moveTo(0,H*.64);ctx.lineTo(W,H*.64);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();
      for(let i=0;i<9;i++){const y=H*.64+(i*i/(9*9))*H*.36;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
      for(let x=0;x<W;x+=W/8){ctx.beginPath();ctx.moveTo(W/2,H*.64);ctx.lineTo(x,H);ctx.stroke();}
      // counter
      ctx.fillStyle="#172b40"; ctx.fillRect(W*.68,H*.33,W*.23,H*.22);
      ctx.fillStyle="#223c53"; ctx.fillRect(W*.65,H*.31,W*.29,H*.035);
      // menu
      ctx.fillStyle="#d9f8ff"; ctx.fillRect(W*.72,H*.12,W*.16,H*.16);
      ctx.fillStyle="#07111d"; ctx.font=`${Math.max(10,W*.013)}px Arial`; ctx.fillText("MENU",W*.78,H*.15);
      ctx.fillText("CAFÉ  •  PIZZA",W*.735,H*.2); ctx.fillText("PASTA  •  JUICE",W*.735,H*.235);
      // tables
      const table=(cx,cy,s)=>{ctx.fillStyle="#263f51";ctx.beginPath();ctx.ellipse(cx,cy,W*.085*s,H*.025*s,0,0,Math.PI*2);ctx.fill();ctx.fillStyle="#162838";ctx.fillRect(cx-W*.01*s,cy,W*.02*s,H*.12*s);[[cx-W*.07*s,cy+H*.08*s],[cx+W*.07*s,cy+H*.08*s]].forEach(([x,y])=>{ctx.fillStyle="#0d1e2c";ctx.fillRect(x-W*.025*s,y,W*.05*s,H*.045*s)})};
      table(W*.28,H*.55,1.2); table(W*.49,H*.45,.9);
      // waiter
      const bob=Math.sin(time*.003)*3;
      ctx.fillStyle="#26cbe8";ctx.beginPath();ctx.arc(W*.57,H*.28+bob,18,0,Math.PI*2);ctx.fill();
      ctx.fillStyle="#152f42";ctx.fillRect(W*.545,H*.32+bob,W*.05,H*.13);
      ctx.fillStyle="#b7effa";ctx.fillRect(W*.58,H*.36+bob,W*.025,H*.055);
      // lamp glow
      const glow=ctx.createRadialGradient(W*.51,H*.13,1,W*.51,H*.13,W*.23);glow.addColorStop(0,"rgba(51,211,240,.18)");glow.addColorStop(1,"rgba(51,211,240,0)");ctx.fillStyle=glow;ctx.fillRect(0,0,W,H);
      raf=requestAnimationFrame(draw);
    };
    raf=requestAnimationFrame(draw);
    return()=>cancelAnimationFrame(raf);
  },[time]);
  useEffect(()=>{const id=setInterval(()=>setTime(t=>t+16),16);return()=>clearInterval(id)},[]);
  return <canvas className="vr-canvas" ref={canvasRef}/>;
}

export default function VRExperience({ notify }) {
  const [step,setStep]=useState(0);
  const [completed,setCompleted]=useState([]);
  const [full,setFull]=useState(false);
  const [vr,setVr]=useState(false);

  const choose=(i)=> {
    const next = vrDialogue[step].options[i]?.next ?? step;
    if(step===vrDialogue.length-2) setCompleted([0,1,2,3]);
    setStep(next);
    notify?.("Conversation updated.");
  };

  const reset=()=>{setStep(0);setCompleted([]);setVr(false);};

  return <div className={full ? "vr-page fullscreen-vr" : "vr-page"}>
    {!full && <PageHeader eyebrow="IMMERSIVE LAB" title="Restaurant / Paris" description="Practice ordering food and navigating a real-world conversation in desktop 3D mode." action={<button className="btn btn-primary" onClick={()=>setFull(true)}><Maximize2 size={15}/><span>Focus mode</span></button>} />}
    <div className="vr-workspace">
      <div className="vr-scene">
        <Scene />
        <div className="vr-overlay top-left"><span className="live-dot"/> DESKTOP 3D MODE</div>
        <div className="vr-overlay top-right"><button onClick={()=>setFull(false)}><Maximize2 size={16}/></button><button onClick={reset}><RotateCcw size={16}/></button></div>
        <div className="vr-hud"><div><MousePointer2 size={15}/> WASD + mouse to explore</div><div><Eye size={15}/> VR ready</div></div>
        <div className="vr-crosshair">+</div>
      </div>
      <aside className="vr-panel">
        <div className="vr-panel-head"><div><div className="eyebrow">RESTAURANT LESSON</div><h2>Conversation Lab</h2></div><span>+50 XP</span></div>
        <div className="objective-list"><b>OBJECTIVES</b>{["Greet the waiter","Ask for the menu","Order food","Ask for the price","Complete the conversation"].map((x,i)=><div key={x} className={completed.includes(i)?"done":""}>{completed.includes(i)?<Check size={14}/>:<span>{i+1}</span>} {x}</div>)}</div>
        <div className="dialogue"><div className="speaker"><span className="npc-avatar">W</span><div><small>WAITER</small><p>{vrDialogue[step].npc}</p></div></div>{vrDialogue[step].options.length>0 && <div className="dialogue-options">{vrDialogue[step].options.map((o,i)=><button key={o.label} onClick={()=>choose(i)}>{o.label}<ChevronRight size={15}/></button>)}</div>}{step===vrDialogue.length-1 && <button className="btn btn-primary btn-full" onClick={reset}><span>Restart conversation</span><RotateCcw size={15}/></button>}</div>
        <div className="vr-footer-note"><Headphones size={15}/><span>{vr ? "VR session requested." : "VR device not detected — continue in Desktop 3D Mode."}</span></div>
        <button className="btn btn-ghost btn-full" onClick={()=>{setVr(true);notify?.("WebXR session request simulated in frontend preview.")}}><Headphones size={15}/><span>Enter VR</span></button>
      </aside>
    </div>
  </div>;
}