import React, { useState } from "react";
import { ArrowRight, LockKeyhole, Mail, Orbit } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { useAuth } from "../context/AuthContext";

export default function Login({ notify }) {
  const [email, setEmail] = useState("demo@talksphere.com");
  const [password, setPassword] = useState("Demo123!");
  const { login } = useAuth();
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    try {
      login(email, password);
      notify?.("Welcome back to TalkSphere.");
      navigate("/app");
    } catch (error) {
      notify?.(error.message, "error");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow" />
      <div className="auth-top"><Logo/><Link to="/">Back to home</Link></div>
      <div className="auth-card">
        <div className="auth-orbit"><Orbit size={24}/></div>
        <div className="eyebrow">WELCOME BACK</div>
        <h1>Continue your conversation.</h1>
        <p>Sign in to return to your language orbit.</p>
        <form onSubmit={submit}>
          <label>Email<input value={email} onChange={e => setEmail(e.target.value)} type="email" required placeholder="you@example.com"/><Mail size={16}/></label>
          <label>Password<input value={password} onChange={e => setPassword(e.target.value)} type="password" required placeholder="••••••••"/><LockKeyhole size={16}/></label>
          <div className="form-row"><span>Demo access is enabled</span><button type="button" className="text-button">Forgot password?</button></div>
          <button className="btn btn-primary btn-full" type="submit"><span>Sign in</span><ArrowRight size={16}/></button>
        </form>
        <div className="auth-demo"><b>Demo account</b><span>demo@talksphere.com · Demo123!</span></div>
        <p className="auth-switch">New to TalkSphere? <Link to="/register">Create an account</Link></p>
      </div>
    </div>
  );
}