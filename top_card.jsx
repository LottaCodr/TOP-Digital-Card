import { useState } from "react";

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes drop     { from { opacity:0; transform:translateY(-20px); } to { opacity:1; transform:translateY(0); } }
  @keyframes pulse    { 0%,100%{opacity:1} 50%{opacity:.35} }
  @keyframes shimmer  { from{background-position:-200% center} to{background-position:200% center} }
  @keyframes grain    { 0%,100%{transform:translate(0,0)} 20%{transform:translate(-1%,1%)}
                        40%{transform:translate(1%,-1%)} 60%{transform:translate(-1%,0)} 80%{transform:translate(0,1%)} }
  @keyframes borderPulse { 0%,100%{border-color:#1E1E1E} 50%{border-color:#2A2107} }

  .dc-root {
    min-height: 100vh; background: #080808;
    display: flex; align-items: center; justify-content: center;
    padding: 24px; font-family: 'DM Sans', sans-serif;
    position: relative; overflow: hidden;
  }

  .dc-bg {
    position: fixed; inset: 0; pointer-events: none; z-index: 0;
    background:
      radial-gradient(ellipse at 25% 15%, rgba(201,169,110,0.08) 0%, transparent 52%),
      radial-gradient(ellipse at 78% 80%, rgba(201,169,110,0.05) 0%, transparent 48%);
  }

  .dc-grain {
    position: fixed; top:-50%; left:-50%; width:200%; height:200%;
    opacity:.04; pointer-events:none; z-index:1;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    animation: grain .4s steps(1) infinite;
  }

  .dc-card {
    width:100%; max-width:380px; position:relative; z-index:2;
    background:#141414; border:1px solid #1E1E1E; border-radius:28px;
    overflow:hidden; animation: fadeUp .9s cubic-bezier(0.16,1,0.3,1) .1s both;
  }

  /* ── HERO ── */
  .dc-hero {
    padding: 40px 32px 32px; background:#0D0D0D;
    position:relative; overflow:hidden;
  }
  .dc-hero-glow {
    position:absolute; top:-60px; right:-60px; width:240px; height:240px;
    border-radius:50%; pointer-events:none;
    background:radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 70%);
  }
  .dc-hero-glow2 {
    position:absolute; bottom:-40px; left:-40px; width:160px; height:160px;
    border-radius:50%; pointer-events:none;
    background:radial-gradient(circle, rgba(201,169,110,0.04) 0%, transparent 70%);
  }

  /* wordmark */
  .dc-wordmark { display:flex; align-items:flex-end; margin-bottom:6px; position:relative; }
  .dc-wm-l {
    font-family:'Syne',sans-serif; font-weight:800; font-size:62px;
    line-height:.95; letter-spacing:-.025em; color:#F5F1EB;
    opacity:0; animation: drop .55s cubic-bezier(0.16,1,0.3,1) both;
  }
  .dc-wm-p {
    font-family:'Syne',sans-serif; font-weight:800; font-size:62px;
    line-height:.95; color:#C9A96E;
    opacity:0; animation: drop .55s cubic-bezier(0.16,1,0.3,1) both;
  }

  .dc-subtitle {
    font-size:10px; color:#5A5A5A; letter-spacing:.22em;
    text-transform:uppercase; font-weight:500; margin-bottom:22px;
    opacity:0; animation:fadeIn .5s ease 1.1s both;
  }

  .dc-tagline {
    font-family:'Syne',sans-serif; font-weight:700;
    font-size:18px; color:#F5F1EB; line-height:1.25;
    opacity:0; animation:fadeIn .5s ease 1.2s both;
  }
  .dc-tagline em { font-style:normal; color:#C9A96E; }

  /* ── SECTIONS ── */
  .dc-section {
    padding:22px 32px; border-top:1px solid #1E1E1E;
    animation:fadeIn .5s ease 1.3s both;
  }
  .dc-section-label {
    font-size:10px; color:#5A5A5A; letter-spacing:.2em;
    text-transform:uppercase; font-weight:500; margin-bottom:14px;
  }

  /* identity */
  .dc-identity { display:flex; align-items:center; gap:14px; }
  .dc-avatar {
    width:52px; height:52px; flex-shrink:0;
    background:linear-gradient(135deg,#1E1E1E,#252525);
    border:1px solid #2A2A2A; border-radius:16px;
    display:flex; align-items:center; justify-content:center;
  }
  .dc-avatar span {
    font-family:'Syne',sans-serif; font-weight:800;
    font-size:22px; color:#C9A96E;
  }
  .dc-name {
    font-family:'Syne',sans-serif; font-weight:700;
    font-size:18px; color:#F5F1EB; margin-bottom:2px;
  }
  .dc-role   { font-size:12px; color:#C9A96E; margin-bottom:4px; letter-spacing:.03em; }
  .dc-locale { font-size:12px; color:#5A5A5A; font-weight:300; }

  /* services */
  .dc-services { display:grid; grid-template-columns:1fr 1fr; gap:8px; }
  .dc-svc {
    background:#1A1A1A; border:1px solid #222; border-radius:10px;
    padding:12px; cursor:default;
    transition:border-color .25s, background .25s;
  }
  .dc-svc:hover { border-color:#C9A96E; background:#1E1A14; }
  .dc-svc-n {
    font-family:'Syne',sans-serif; font-weight:700;
    font-size:10px; color:#C9A96E; letter-spacing:.1em;
    display:block; margin-bottom:5px;
  }
  .dc-svc-name { font-size:12px; color:#9A9A9A; font-weight:400; transition:color .25s; }
  .dc-svc:hover .dc-svc-name { color:#F5F1EB; }

  /* work */
  .dc-work-list { display:flex; flex-direction:column; gap:12px; }
  .dc-work-item { display:flex; align-items:center; gap:10px; }
  .dc-work-dot  { width:7px; height:7px; border-radius:50%; flex-shrink:0; animation:pulse 2.2s ease infinite; }
  .dc-work-name { font-size:13px; color:#F5F1EB; font-weight:500; flex:1; }
  .dc-work-tag  {
    font-size:10px; color:#5A5A5A; letter-spacing:.08em;
    text-transform:uppercase; background:#1A1A1A;
    border:1px solid #222; border-radius:6px; padding:3px 8px;
  }

  /* contact */
  .dc-contact-row {
    display:flex; align-items:center; gap:0;
    padding:11px 0; border-bottom:1px solid #1A1A1A;
  }
  .dc-contact-row:last-of-type { border-bottom:none; }
  .dc-contact-key {
    font-size:10px; color:#5A5A5A; letter-spacing:.14em;
    text-transform:uppercase; width:52px; flex-shrink:0;
  }
  .dc-contact-val {
    font-size:13px; color:#F5F1EB; font-weight:400;
    flex:1; text-decoration:none; transition:color .2s;
  }
  .dc-contact-val:hover { color:#C9A96E; }
  .dc-copy {
    background:#1E1E1E; border:none; border-radius:6px;
    padding:5px 12px; font-size:10px; color:#5A5A5A;
    cursor:pointer; font-family:'DM Sans',sans-serif;
    transition:all .2s; letter-spacing:.04em; flex-shrink:0;
  }
  .dc-copy:hover { background:#2A2A2A; color:#F5F1EB; }
  .dc-copy.ok { background:rgba(212,255,77,0.1); color:#D4FF4D; }

  /* socials */
  .dc-socials { display:flex; gap:8px; margin-top:16px; }
  .dc-social {
    flex:1; background:#1A1A1A; border:1px solid #1E1E1E;
    border-radius:8px; padding:9px 4px; font-size:10px;
    color:#5A5A5A; cursor:pointer; text-align:center;
    text-decoration:none; display:block;
    transition:border-color .2s, color .2s;
    letter-spacing:.05em; text-transform:uppercase; font-weight:500;
  }
  .dc-social:hover { border-color:#C9A96E; color:#F5F1EB; }

  /* CTA */
  .dc-cta-wrap { padding:20px 32px 28px; }
  .dc-cta {
    width:100%; background:#C9A96E; color:#080808;
    border:none; border-radius:12px; padding:17px;
    font-family:'Syne',sans-serif; font-weight:700;
    font-size:15px; cursor:pointer; letter-spacing:.02em;
    transition:opacity .2s, transform .15s;
  }
  .dc-cta:hover  { opacity:.86; transform:translateY(-2px); }
  .dc-cta:active { transform:translateY(0); opacity:1; }

  /* footer */
  .dc-footer {
    padding:14px 32px; border-top:1px solid #1A1A1A;
    display:flex; justify-content:space-between; align-items:center;
  }
  .dc-footer-text { font-size:11px; color:#2E2E2E; font-weight:300; }
  .dc-footer-dot  { width:4px; height:4px; border-radius:50%; background:#C9A96E; opacity:.5; }

  ::-webkit-scrollbar { display:none; }
`;

const WM = [
  ["T",false,".4s"], [".",true,".52s"],
  ["O",false,".68s"], [".",true,".8s"],
  ["P",false,".95s"], [".",true,"1.07s"],
];

const SVCS = [
  { n:"01", name:"Branding & Identity" },
  { n:"02", name:"AI App Development" },
  { n:"03", name:"Motion & Animation" },
  { n:"04", name:"Artworks & Illustration" },
];

const WORK = [
  { name:"Glimms",          tag:"In Dev",  color:"#D4FF4D" },
  { name:"nēro",            tag:"Beta",    color:"#C9A96E" },
  { name:"Nile Valley EMR", tag:"Active",  color:"#4ECDC4" },
];

const SOCIALS = ["Instagram","X / Twitter","LinkedIn"];

export default function TOPDigitalCard() {
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard?.writeText("hello@topone.co").catch(()=>{});
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const startProject = () => {
    window.location.href = "mailto:hello@topone.co?subject=Project Brief — T.O.P";
  };

  return (
    <div className="dc-root">
      <style>{STYLES}</style>
      <div className="dc-bg" />
      <div className="dc-grain" />

      <div className="dc-card">

        {/* HERO */}
        <div className="dc-hero">
          <div className="dc-hero-glow" />
          <div className="dc-hero-glow2" />

          <div className="dc-wordmark">
            {WM.map(([char, isGold, delay], i) => (
              <span
                key={i}
                className={isGold ? "dc-wm-p" : "dc-wm-l"}
                style={{ animationDelay: delay }}
              >
                {char}
              </span>
            ))}
          </div>

          <div className="dc-subtitle">Top One Percent</div>

          <div className="dc-tagline">
            Built different.<br />
            <em>Built to last.</em>
          </div>
        </div>

        {/* IDENTITY */}
        <div className="dc-section">
          <div className="dc-identity">
            <div className="dc-avatar"><span>L</span></div>
            <div>
              <div className="dc-name">Lotanna</div>
              <div className="dc-role">Founder & CEO</div>
              <div className="dc-locale">Abuja, Nigeria · Est. 2024</div>
            </div>
          </div>
        </div>

        {/* SERVICES */}
        <div className="dc-section">
          <div className="dc-section-label">What We Do</div>
          <div className="dc-services">
            {SVCS.map(s => (
              <div key={s.n} className="dc-svc">
                <span className="dc-svc-n">{s.n}</span>
                <span className="dc-svc-name">{s.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* WORK */}
        <div className="dc-section">
          <div className="dc-section-label">Recent Work</div>
          <div className="dc-work-list">
            {WORK.map(w => (
              <div key={w.name} className="dc-work-item">
                <div className="dc-work-dot" style={{ background: w.color }} />
                <span className="dc-work-name">{w.name}</span>
                <span className="dc-work-tag">{w.tag}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CONTACT */}
        <div className="dc-section">
          <div className="dc-section-label">Contact</div>

          <div className="dc-contact-row">
            <span className="dc-contact-key">Email</span>
            <span className="dc-contact-val">hello@topone.co</span>
            <button className={`dc-copy${copied?" ok":""}`} onClick={copy}>
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>

          <div className="dc-contact-row">
            <span className="dc-contact-key">Web</span>
            <a href="https://topone.co" target="_blank" rel="noreferrer" className="dc-contact-val">
              topone.co
            </a>
          </div>

          <div className="dc-socials">
            {SOCIALS.map(s => (
              <a key={s} href="#" className="dc-social">{s}</a>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="dc-cta-wrap">
          <button className="dc-cta" onClick={startProject}>
            Start a Project →
          </button>
        </div>

        {/* FOOTER */}
        <div className="dc-footer">
          <span className="dc-footer-text">topone.co · Abuja, Nigeria</span>
          <div className="dc-footer-dot" />
          <span className="dc-footer-text">© 2024 T.O.P</span>
        </div>

      </div>
    </div>
  );
}
