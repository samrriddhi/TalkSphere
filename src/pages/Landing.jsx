import React from "react";
import {
  ArrowRight,
  Play,
  Globe2,
  Headphones,
  Mic2,
  BarChart3,
  Sparkles,
  Zap,
  Check,
  ChevronRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo";

const features = [
  [
    "Interactive Lessons",
    "Build practical language skills through structured, bite-sized lessons.",
    BookOpenIcon,
  ],
  [
    "Smart Vocabulary",
    "Learn useful words and remember them with focused review.",
    Sparkles,
  ],
  [
    "Pronunciation Practice",
    "Speak naturally and get instant browser-based feedback.",
    Mic2,
  ],
  [
    "Conversation Lab",
    "Order a meal in Paris or Madrid in standard, 3D or headset mode.",
    Headphones,
  ],
  [
    "Progress Tracking",
    "See your growth, streaks, XP and learning activity at a glance.",
    BarChart3,
  ],
  [
    "Local AI Coach",
    "Practice a hotel check-in, book train tickets or chat about hobbies.",
    Zap,
  ],
];

function BookOpenIcon(props) {
  return <Globe2 {...props} />;
}

export default function Landing() {
  return (
    <div className="landing">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="landing-nav container">
        <Logo />
        <div className="landing-links">
          <a href="#method">Method</a>
          <a href="#features">Features</a>
          <a href="#languages">Languages</a>
          <Link to="/login" className="nav-signin">
            Sign in
          </Link>
          <Link to="/register" className="btn btn-primary btn-small">
            <span>Start learning</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </nav>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow">LANGUAGE LEARNING, REIMAGINED</div>
          <h1>
            Step into a <span>new language.</span>
          </h1>
          <p>
            Build the confidence to speak by practicing where conversation
            actually happens — inside your own immersive learning orbit.
          </p>
          <div className="hero-actions">
            <Link to="/register" className="btn btn-primary">
              <span>Create your orbit</span>
              <ArrowRight size={17} />
            </Link>
            <Link to="/restaurant" className="btn btn-ghost">
              <Play size={15} />
              <span>Try the restaurant</span>
            </Link>
          </div>
          <div className="social-proof">
            <div className="avatar-stack">
              <i>A</i>
              <i>M</i>
              <i>S</i>
              <i>+</i>
            </div>
            <span>Join 12,000+ curious speakers</span>
          </div>
        </div>

        <div className="hero-orbit">
          <div className="orbit-ring ring-a" />
          <div className="orbit-ring ring-b" />
          <div className="orbit-ring ring-c" />
          <div className="planet">
            <Globe2 size={62} />
            <small>FR / EN</small>
          </div>
          <div className="float-card session-card">
            <span className="live-dot" /> LIVE SESSION
            <strong>Restaurant / Paris</strong>
            <small>Conversation lab · 08:42</small>
          </div>
          <div className="float-card streak-card">
            🔥 <b>7 day streak</b>
            <span>Keep your orbit warm</span>
          </div>
          <div className="orbital-dot dot-one" />
          <div className="orbital-dot dot-two" />
        </div>
      </section>

      <section id="method" className="method container">
        <div className="section-kicker">THE TALKSPHERE METHOD</div>
        <div className="method-grid">
          <div>
            <span>01</span>
            <h2>Learn the language.</h2>
            <p>
              Build a strong foundation with practical vocabulary, phrases and
              lessons.
            </p>
          </div>
          <div>
            <span>02</span>
            <h2>Practice the moment.</h2>
            <p>
              Turn passive knowledge into real conversation through guided
              scenarios.
            </p>
          </div>
          <div>
            <span>03</span>
            <h2>Enter the world.</h2>
            <p>Practice a restaurant exchange from greeting to payment.</p>
          </div>
        </div>
      </section>

      <section id="features" className="section container">
        <div className="section-heading centered">
          <div className="eyebrow">BUILT FOR REAL CONVERSATIONS</div>
          <h2>
            Everything you need to <span>speak with confidence.</span>
          </h2>
          <p>One focused workspace for learning, practice and immersion.</p>
        </div>
        <div className="feature-grid">
          {features.map(([title, text, Icon]) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon">
                <Icon size={21} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <ChevronRight className="feature-arrow" size={17} />
            </div>
          ))}
        </div>
      </section>

      <section id="languages" className="language-section">
        <div className="container language-panel">
          <div>
            <div className="eyebrow">YOUR LANGUAGE ORBIT</div>
            <h2>French or Spanish?</h2>
            <p>
              Learn with English translations and switch courses in Settings.
            </p>
          </div>
          <div className="language-pills">
            <span>ES</span>
            <span>FR</span>
          </div>
        </div>
      </section>

      <section className="cta container">
        <div className="cta-glow" />
        <div className="eyebrow">READY WHEN YOU ARE</div>
        <h2>
          Step into a <span>new language.</span>
        </h2>
        <p>Your next conversation starts here.</p>
        <Link to="/register" className="btn btn-primary">
          <span>Create your orbit</span>
          <ArrowRight size={17} />
        </Link>
        <div className="checks">
          <span>
            <Check size={14} /> Local-first
          </span>
          <span>
            <Check size={14} /> No paid AI required
          </span>
          <span>
            <Check size={14} /> Browser playback
          </span>
        </div>
      </section>

      <footer className="landing-footer container">
        <Logo />
        <span>© 2026 TalkSphere. Learn languages. Enter the conversation.</span>
      </footer>
    </div>
  );
}
