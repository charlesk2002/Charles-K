import React, { useEffect, useRef, useState } from "react";

/**
 * AboutUs - Futuristic / Inspirational / Visually Stunning About Page
 *
 * Usage:
 * 1. Drop this file into src/components/AboutUs.js
 * 2. Route to it: <Route path="/about" element={<AboutUs />} />
 * 3. Replace AUDIO_SRC with your hosted inspirational audio file URL (optional).
 *
 * NOTE: This component intentionally avoids external libs so it runs out-of-the-box.
 */

const AUDIO_SRC = "https://www.bensound.com/bensound-music/bensound-epic.mp3";

export default function AboutUs() {
  const heroRef = useRef(null);
  const orbRef = useRef(null);
  const linesRef = useRef(null);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [audioVolume, setAudioVolume] = useState(0.6);
  const audioRef = useRef(null);

  // Parallax effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (heroRef.current) {
        // slow upward translation of hero text
        heroRef.current.style.transform = `translateY(${Math.min(scrolled * -0.06, 40)}px)`;
      }
      if (orbRef.current) {
        orbRef.current.style.transform = `translateY(${scrolled * -0.03}px) rotate(${scrolled * 0.02}deg)`;
      }
      if (linesRef.current) {
        linesRef.current.style.transform = `translateY(${scrolled * -0.02}px)`;
        linesRef.current.style.opacity = `${Math.max(0.35, 1 - scrolled / 900)}`;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Audio control
  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = audioVolume;
  }, [audioVolume]);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (audioPlaying) {
      audioRef.current.pause();
      setAudioPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        // Autoplay often blocked by browsers - user interaction required
        setAudioPlaying(false);
      });
      setAudioPlaying(true);
    }
  };

  // Team sample data (replace with real names/photos)
  const team = [
    { name: "Dr.Aaron.", role: "Sales Promoter", bio: "Boosts the Company Sales." },
    { name: "Brian D.", role: "Founder", bio: "Vision & product strategy." },
    { name: "Charles Kiwumulo", role: "Lead Engineer", bio: "Builds the invisible engine & deisigns the visible side of the site  ." },
  ];

  return (
    <div className="about-root">
      {/* Background / decorative elements */}
      <div className="bg-blob" aria-hidden="true" />
      <div className="tech-lines" ref={linesRef} aria-hidden="true">
        <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="tech-svg">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0" stopColor="#00fff0" stopOpacity="0.6" />
              <stop offset="1" stopColor="#0078ff" stopOpacity="0.4" />
            </linearGradient>
          </defs>
          <path d="M0,160 C200,80 400,220 600,160 C800,100 1000,220 1200,160" stroke="url(#g1)" strokeWidth="1.6" fill="none" />
        </svg>
      </div>

      {/* Hero */}
      <section className="hero">
        <div className="hero-left">
          <h2 className="micro"></h2>
          <h1 className="headline" ref={heroRef}>
            We build the future — with calm, craft, and courage.
          </h1>
          <p className="lead">
At Brian Duuka, we connect you to the future with quality and style — offering cutting-edge electronics and smart technology for everyday life.
          </p>

          <div className="cta-row">
            <a href="/shop" className="btn primary">Explore Shop</a>
            <a href="/account" className="btn ghost">Your Account</a>
            <div className="audio-controls" aria-hidden={!AUDIO_SRC}>
              {AUDIO_SRC ? (
                <>
                  <button className="audio-btn" onClick={toggleAudio} aria-pressed={audioPlaying}>
                    {audioPlaying ? "⏸ Pause" : "▶️ Play Music"}
                  </button>
                  <div className="vol">
                    <label htmlFor="vol" className="visually-hidden">Volume</label>
                    <input
                      id="vol"
                      type="range"
                      min="0"
                      max="1"
                      step="0.01"
                      value={audioVolume}
                      onChange={(e) => setAudioVolume(Number(e.target.value))}
                    />
                  </div>
                </>
              ) : (
                <div className="hint">Add an inspirational track by setting <code>AUDIO_SRC</code> in this component.</div>
              )}
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="orb" ref={orbRef} aria-hidden="true">
            <svg viewBox="0 0 200 200" className="orb-svg">
              <defs>
                <radialGradient id="rg" cx="0.3" cy="0.2">
                  <stop offset="0" stopColor="#aefeff" stopOpacity="0.95" />
                  <stop offset="1" stopColor="#0066ff" stopOpacity="0.06" />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="80" fill="url(#rg)"/>
            </svg>
            <div className="chip">
              <div className="chip-row">
                <div className="led" />
                <div className="led" />
                <div className="led" />
              </div>
              <div className="chip-text">NEUROCORE · v3</div>
            </div>
          </div>
        </div>
      </section>

      {/* Story & mission */}
      <section className="content">
        <div className="glass card">
          <h3>Our Story</h3>
          <p>
            Brian Duuka Shop started with a simple idea: to make quality products accessible and affordable for everyone. Since our launch, we have served hundreds of happy customers and continue to grow with passion and dedication
          </p>
        </div>

        <div className="glass card">
          <h3>Our Mission</h3>
          <p>
At Brian Duuka Digital Shop, our mission is to empower individuals and businesses by providing high-quality digital products, gadgets, and online services that enhance productivity, creativity, and connectivity. We are committed to delivering affordable, reliable, and innovative solutions through exceptional customer service and a seamless online shopping experience
          </p>
        </div>
      </section>

      {/* Team */}
      <section className="team">
        <h3 className="team-title">Meet the team</h3>
        <div className="team-grid">
          {team.map((m, i) => (
            <article key={i} className="team-card" tabIndex={0} aria-label={`${m.name}, ${m.role}`}>
              <div className="avatar" aria-hidden="true">
                <svg viewBox="0 0 100 100"><circle cx="50" cy="40" r="18" /><rect x="16" y="62" width="68" height="20" rx="8" /></svg>
              </div>
              <div className="meta">
                <strong>{m.name}</strong>
                <span className="role">{m.role}</span>
                <p className="bio">{m.bio}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="f">
        © {new Date().getFullYear()} Brian Duuka • Crafted with curiosity and care.
      </footer>

      {/* Audio element (optional) */}
      {AUDIO_SRC && <audio ref={audioRef} src={AUDIO_SRC} loop preload="metadata" />}

      {/* Styles */}
      <style>{`
        :root{
          --bg-1: #0b1220;
          --bg-2: #071028;
          --accent-a: #00fff0;
          --accent-b: #0078ff;
          --glass: rgba(255,255,255,0.06);
        }
        .about-root{
          min-height:100vh;
          color: #eaf8ff;
          background: radial-gradient(1200px 600px at 10% 10%, rgba(0,140,255,0.06), transparent),
                      linear-gradient(180deg, var(--bg-1), var(--bg-2));
          font-family: Inter, Poppins, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
          padding:40px 28px;
          overflow-x:hidden;
        }
        .bg-blob{
          position:fixed;
          inset: -15% -10% auto auto;
          width:50vw; height:50vh;
          background: radial-gradient(circle at 20% 20%, rgba(0,255,240,0.08), transparent 30%),
                      radial-gradient(circle at 80% 80%, rgba(0,120,255,0.06), transparent 30%);
          filter: blur(80px);
          pointer-events:none;
          z-index:0;
        }
        .tech-lines{ position: fixed; inset:0; z-index:0; opacity:0.9; transform-origin:center; pointer-events:none; }
        .tech-svg{ width:100%; height:200px; display:block; }

        .hero{
          display:flex;
          gap:24px;
          align-items:center;
          justify-content:space-between;
          z-index:2;
          position:relative;
          max-width:1200px;
          margin: 0 auto;
          padding:36px 12px;
        }
        .hero-left{ flex:1; min-width:280px; padding-right:12px; }
        .hero-right{ width:360px; display:flex; align-items:center; justify-content:center; }

        .micro{
          font-size:0.95rem;
          color: #bff7f6;
          margin:0 0 12px 0;
          letter-spacing:1px;
          opacity:0.95;
        }
        .headline{
          margin:0 0 14px 0;
          font-size:2.1rem;
          line-height:1.05;
          background: linear-gradient(90deg, var(--accent-a), var(--accent-b));
          -webkit-background-clip:text;
          -webkit-text-fill-color:transparent;
          filter: drop-shadow(0 8px 30px rgba(0,120,255,0.06));
          transition: transform 400ms cubic-bezier(.2,.9,.3,1);
        }
        .lead{
          margin:0 0 20px 0;
          color:#cfeffd;
          max-width:720px;
          font-size:1.02rem;
        }

        .cta-row{ display:flex; gap:12px; align-items:center; flex-wrap:wrap; }
        .btn{
          padding:12px 16px;
          border-radius:10px;
          text-decoration:none;
          display:inline-flex;
          align-items:center;
          gap:8px;
          font-weight:600;
          cursor:pointer;
          border:1px solid rgba(255,255,255,0.06);
        }
        .btn.primary{
          background: linear-gradient(90deg, var(--accent-a), var(--accent-b));
          color:#021428;
          box-shadow: 0 8px 30px rgba(0,120,255,0.12);
        }
        .btn.ghost{
          background:transparent;
          color:#bfeeff;
          border: 1px solid rgba(190,238,255,0.12);
        }

        .audio-controls{ display:flex; gap:10px; align-items:center; }
        .audio-btn{ padding:10px 12px; border-radius:8px; background:rgba(255,255,255,0.04); border:none; color:#eaffff; cursor:pointer; }
        .audio-btn[aria-pressed="true"]{ box-shadow: inset 0 -2px 0 rgba(0,0,0,0.15); transform: translateY(0); }
        .vol input[type="range"] { width:120px; }

        .hint{ color:#9edfff; font-size:0.9rem; padding:8px 12px; background: rgba(255,255,255,0.02); border-radius:8px; }

        .orb{ width:320px; height:320px; border-radius:20px; position:relative; display:flex; align-items:center; justify-content:center; transform:translateY(0); transition: transform 520ms cubic-bezier(.2,.9,.3,1); }
        .orb-svg{ width:320px; height:320px; display:block; filter: drop-shadow(0 18px 60px rgba(0,120,255,0.12)); }
        .chip{ position:absolute; bottom:18px; left:50%; transform:translateX(-50%); background:linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02)); padding:8px 14px; border-radius:12px; border:1px solid rgba(255,255,255,0.06); display:flex; gap:12px; align-items:center; }
        .chip-row{ display:flex; gap:6px; align-items:center; }
        .led{ width:8px; height:8px; background:linear-gradient(90deg,#aef, #08f); border-radius:999px; box-shadow: 0 4px 12px rgba(0,140,255,0.18); }

        /* Content */
        .content{ max-width:1100px; margin:40px auto 20px; display:grid; grid-template-columns: repeat(2, 1fr); gap:18px; z-index:2; padding: 0 12px; }
        .glass.card{ padding:22px; border-radius:14px; border:1px solid rgba(255,255,255,0.06); background: rgba(255,255,255,0.03); box-shadow: 0 12px 40px rgba(0,0,0,0.45); }
        .glass.card h3{ color: #bff7f6; margin:0 0 8px; }
        .glass.card p{ color:#e6fbff; margin:0; line-height:1.7; }

        /* Team */
        .team{ max-width:1100px; margin:36px auto; padding:0 12px; z-index:2; }
        .team-title{ color:#bff7f6; margin:0 0 18px; font-size:1.1rem; text-align:center; }
        .team-grid{ display:grid; grid-template-columns: repeat(3, 1fr); gap:14px; }
        .team-card{ background: linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01)); border-radius:12px; padding:16px; display:flex; gap:12px; align-items:center; transition: transform 260ms ease, box-shadow 260ms ease; cursor:pointer; border:1px solid rgba(255,255,255,0.04); }
        .team-card:focus, .team-card:hover{ transform: translateY(-8px) rotate(-0.3deg); box-shadow: 0 18px 50px rgba(0,0,0,0.5); outline:none; }
        .avatar{ width:72px; height:72px; border-radius:10px; background: linear-gradient(180deg, rgba(255,255,255,0.03), rgba(255,255,255,0.02)); display:flex; align-items:center; justify-content:center; border:1px solid rgba(255,255,255,0.04); }
        .meta strong{ display:block; color:#eaffff; }
        .meta .role{ color:#9fefff; font-size:0.9rem; display:block; margin-top:2px; }
        .meta .bio{ margin:8px 0 0; font-size:0.95rem; color:#dff8ff; opacity:0.95; }

        .f{ text-align:center; margin:48px 0 24px; color:#9dd8ff; opacity:0.9; z-index:2; }

        /* Responsive */
        @media (max-width:980px){
          .hero{ flex-direction:column-reverse; gap:30px; padding-top:14px; }
          .hero-right{ width:100%; display:flex; justify-content:center; }
          .team-grid{ grid-template-columns: repeat(2, 1fr); }
          .content{ grid-template-columns: 1fr; }
        }
        @media (max-width:560px){
          .team-grid{ grid-template-columns: 1fr; }
          .orb{ width:240px; height:240px; }
          .orb-svg{ width:240px; height:240px; }
          .headline{ font-size:1.5rem; }
        }

        /* Accessibility helpers */
        .visually-hidden { position:absolute !important; height:1px; width:1px; overflow:hidden; clip:rect(1px, 1px, 1px, 1px); white-space:nowrap; }
      `}</style>
    </div>
  );
}
