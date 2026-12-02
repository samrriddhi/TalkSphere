import React, { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";
import { languages } from "../data/mockData";

export default function Register({ notify }) {
  const [form, setForm] = useState({ name: "", username: "", email: "", password: "", nativeLanguage: "English", learningLanguage: "French" });
  const [saving,setSaving]=useState(false);
  const [error,setError]=useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if(saving) return;
    setSaving(true);setError("");
    try {await register(form);notify?.("Your language orbit is ready.");navigate("/app");}
    catch(e){setError(e.message);}
    finally{setSaving(false);}
  };

  return (
    <div className="auth-page">
      <div className="auth-glow" />
      <div className="auth-top"><Logo/><Link to="/">Back to home</Link></div>
      <div className="auth-card register-card">
        <div className="eyebrow">NEW ORBIT</div>
        <h1>Start a conversation.</h1>
        <p>A few details, then your language journey begins.</p>
        <form onSubmit={submit}>
          <label>Name<input value={form.name} onChange={update("name")} required placeholder="Alex Morgan"/></label>
          <label>Username<input value={form.username} onChange={update("username")} required placeholder="alex"/></label>
          <label>Email<input value={form.email} onChange={update("email")} type="email" required placeholder="alex@example.com"/></label>
          <label>Password<input value={form.password} onChange={update("password")} type="password" required minLength={8} placeholder="Create a password"/></label>
          <div className="split-fields">
            <label>Native language<div className="select-wrap"><select value={form.nativeLanguage} onChange={update("nativeLanguage")}>{languages.map(l => <option key={l.code}>{l.name}</option>)}</select><ChevronDown size={15}/></div></label>
            <label>Learning language<div className="select-wrap"><select value={form.learningLanguage} onChange={update("learningLanguage")}>{languages.filter(l => ["French","Spanish"].includes(l.name)).map(l => <option key={l.code}>{l.name}</option>)}</select><ChevronDown size={15}/></div></label>
          </div>
          {error&&<p role="alert">{error}</p>}<button disabled={saving} className="btn btn-primary btn-full" type="submit"><span>{saving?"Creating account...":"Create account"}</span><ArrowRight size={16}/></button>
        </form>
        <p className="auth-switch">Already learning? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}