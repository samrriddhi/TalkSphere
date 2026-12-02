import React, { useState } from "react";
import { Bell, Moon, ShieldCheck, SlidersHorizontal, Volume2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import PageHeader from "../components/PageHeader";

export default function Settings({ notify }) {
  const { user, updateUser } = useAuth();
  const [prefs,setPrefs]=useState({notifications:true,reminders:true,sound:true,...user?.preferences});
  const [saving,setSaving]=useState(false);
  const save=async()=>{setSaving(true);try{await updateUser({preferences:prefs});notify?.("Settings saved.");}catch(error){notify?.(error.message,"error");}finally{setSaving(false);}};
  const toggle=(k)=>setPrefs({...prefs,[k]:!prefs[k]});
  return <div><PageHeader eyebrow="SETTINGS" title="Tune your orbit." description="Control the experience without getting in the way of learning." />
    <div className="settings-grid">
      <section className="panel settings-section"><div className="settings-title"><SlidersHorizontal size={18}/><div><h3>Learning preferences</h3><p>Personalize your practice experience.</p></div></div><SettingRow icon={<Bell size={17}/>} title="Learning notifications" desc="Save notification preference; delivery is planned." on={prefs.notifications} onClick={()=>toggle("notifications")}/><SettingRow icon={<Bell size={17}/>} title="Daily practice reminders" desc="Save reminder preference; scheduling is planned." on={prefs.reminders} onClick={()=>toggle("reminders")}/><SettingRow icon={<Volume2 size={17}/>} title="Sound effects" desc="Enable phrase audio playback." on={prefs.sound} onClick={()=>toggle("sound")}/></section>
      <section className="panel settings-section"><div className="settings-title"><Moon size={18}/><div><h3>Appearance</h3><p>TalkSphere is designed around a focused dark workspace.</p></div></div><div className="theme-choice active"><span className="theme-preview dark-preview"/><div><b>Dark Orbit</b><small>Deep navy with cyan accents</small></div><ShieldCheck size={16}/></div><div className="theme-choice"><span className="theme-preview system-preview"/><div><b>System</b><small>Coming later</small></div></div></section>
    </div><button className="btn btn-primary" disabled={saving} onClick={save}>Save preferences</button>
  </div>;
}

function SettingRow({icon,title,desc,on,onClick}) {
  return <div className="setting-row"><div className="setting-icon">{icon}</div><div><b>{title}</b><span>{desc}</span></div><button role="switch" aria-label={title} aria-checked={!!on} className={`toggle ${on?"on":""}`} onClick={onClick}><i/></button></div>;
}