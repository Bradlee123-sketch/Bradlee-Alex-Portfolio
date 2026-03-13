import { useState, useEffect, useRef } from "react";
import { WebCorner, WebSVG, WebShot } from "./WebElements.jsx";

const ORBS = [
  { size: 18, delay: "0s",   dur: "12s", anim: "orbPath1", top: "18%", left: "12%" },
  { size: 12, delay: "2s",   dur: "9s",  anim: "orbPath2", top: "60%", left: "70%" },
  { size: 16, delay: "0.5s", dur: "14s", anim: "orbPath3", top: "40%", left: "35%" },
  { size: 10, delay: "3s",   dur: "7s",  anim: "orbPath4", top: "75%", left: "20%" },
  { size: 14, delay: "1.5s", dur: "11s", anim: "orbPath5", top: "25%", left: "75%" },
  { size: 9,  delay: "4s",   dur: "8s",  anim: "orbPath6", top: "55%", left: "55%" },
];

function HeroOrbs() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 3, overflow: "hidden" }}>
      {ORBS.map((o, i) => (
        <div key={i} style={{
          position: "absolute", top: o.top, left: o.left,
          width: o.size, height: o.size, borderRadius: "50%",
          background: "radial-gradient(circle at 35% 35%,#ff6666,#cc0000)",
          boxShadow: `0 0 ${o.size + 8}px #cc0000, 0 0 ${o.size * 3}px #cc000055`,
          animation: `${o.anim} ${o.dur} ease-in-out infinite`,
          animationDelay: o.delay,
        }} />
      ))}
    </div>
  );
}

function PhotoFrame() {
  return (
    <div style={{ position: "relative", zIndex: 2, animation: "float 6s ease-in-out infinite" }}>

      {/* ── SITTING MAN ON TOP OF FRAME ── */}
      <div style={{
        position: "absolute", top: -95, left: "50%",
        transform: "translateX(-50%)",
        zIndex: 5, pointerEvents: "none",
      }}>
        <svg width="160" height="100" viewBox="0 0 180 120" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="screenGlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4af" stopOpacity="0.9"/>
              <stop offset="100%" stopColor="#069" stopOpacity="0.7"/>
            </linearGradient>
            {/* Typing animation keyframes */}
            <style>{`
              @keyframes sitTyping {
                0%,100% { transform: translateY(0px) rotate(-2deg); }
                50%      { transform: translateY(-2px) rotate(1deg); }
              }
              @keyframes screenFlicker {
                0%,95%,100% { opacity:1; }
                97%          { opacity:0.7; }
              }
              @keyframes codeScroll {
                0%   { transform: translateY(0); }
                100% { transform: translateY(-18px); }
              }
              @keyframes armBob {
                0%,100% { transform: rotate(-5deg); }
                50%      { transform: rotate(5deg); }
              }
              @keyframes headNod {
                0%,100% { transform: rotate(0deg); }
                50%      { transform: rotate(-4deg); }
              }
              @keyframes eyeBlink {
                0%,90%,100% { scaleY:1; }
                95%          { scaleY:0.1; }
              }
            `}</style>
          </defs>

          {/* ── FRAME TOP EDGE (person sits on this) ── */}
          <rect x="20" y="108" width="140" height="4" rx="2" fill="#cc0000" opacity="0.6"/>

          {/* ── LEGS hanging over frame ── */}
          {/* Left leg */}
          <rect x="62" y="96" width="12" height="22" rx="5" fill="#1a1a2e"/>
          {/* Left foot */}
          <ellipse cx="65" cy="118" rx="9" ry="5" fill="#cc0000"/>
          {/* Right leg */}
          <rect x="104" y="96" width="12" height="22" rx="5" fill="#1a1a2e"/>
          {/* Right foot */}
          <ellipse cx="113" cy="118" rx="9" ry="5" fill="#cc0000"/>

          {/* ── BODY (sitting, slightly leaning forward) ── */}
          <rect x="60" y="60" width="58" height="42" rx="10" fill="#cc0000"/>
          {/* Shirt collar */}
          <path d="M78 60 Q89 68 100 60" stroke="#fff" strokeWidth="1.5" fill="none" opacity="0.6"/>

          {/* ── HEAD ── */}
          <g style={{ animation: "headNod 2.4s ease-in-out infinite", transformOrigin: "89px 48px" }}>
            {/* Neck */}
            <rect x="83" y="52" width="12" height="10" rx="4" fill="#c68642"/>
            {/* Head */}
            <ellipse cx="89" cy="40" rx="18" ry="20" fill="#c68642"/>
            {/* Hair */}
            <path d="M72 36 Q73 18 89 16 Q105 18 106 36 Q104 22 89 20 Q74 22 72 36Z" fill="#1a0a00"/>
            {/* Eyes */}
            <ellipse cx="83" cy="38" rx="3" ry="3.5" fill="#1a0a00" style={{ animation: "eyeBlink 3s infinite" }}/>
            <ellipse cx="95" cy="38" rx="3" ry="3.5" fill="#1a0a00" style={{ animation: "eyeBlink 3s 0.1s infinite" }}/>
            {/* Eye shine */}
            <circle cx="84.2" cy="37" r="1" fill="white" opacity="0.8"/>
            <circle cx="96.2" cy="37" r="1" fill="white" opacity="0.8"/>
            {/* Smile */}
            <path d="M83 45 Q89 50 95 45" stroke="#7a3a00" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
            {/* Beard stubble */}
            <path d="M80 46 Q89 52 98 46" stroke="#3a1a00" strokeWidth="1" fill="none" opacity="0.5"/>
          </g>

          {/* ── LEFT ARM (typing) ── */}
          <g style={{ animation: "armBob 0.5s ease-in-out infinite", transformOrigin: "65px 70px" }}>
            <path d="M68 70 Q55 80 48 90" stroke="#c68642" strokeWidth="8" strokeLinecap="round" fill="none"/>
            {/* Left hand on keyboard */}
            <ellipse cx="48" cy="92" rx="7" ry="5" fill="#c68642"/>
          </g>

          {/* ── RIGHT ARM (typing) ── */}
          <g style={{ animation: "armBob 0.5s ease-in-out infinite reverse", transformOrigin: "113px 70px" }}>
            <path d="M110 70 Q123 80 130 90" stroke="#c68642" strokeWidth="8" strokeLinecap="round" fill="none"/>
            {/* Right hand on keyboard */}
            <ellipse cx="130" cy="92" rx="7" ry="5" fill="#c68642"/>
          </g>

          {/* ── LAPTOP ── */}
          {/* Laptop base/keyboard */}
          <rect x="42" y="88" width="94" height="12" rx="3" fill="#2a2a3e"/>
          <rect x="44" y="89" width="90" height="9" rx="2" fill="#1a1a2e"/>
          {/* Keyboard keys suggestion */}
          {[0,1,2,3,4,5,6,7,8].map(k => (
            <rect key={k} x={48 + k*10} y="91" width="7" height="4" rx="1" fill="#333355" opacity="0.8"/>
          ))}

          {/* Laptop screen */}
          <rect x="50" y="40" width="78" height="52" rx="4" fill="#1a1a2e"/>
          <rect x="52" y="42" width="74" height="48" rx="3" fill="url(#screenGlow)"
            style={{ animation: "screenFlicker 5s infinite" }}/>

          {/* Code lines on screen — scrolling */}
          <g clipPath="url(#screenClip)" style={{ animation: "codeScroll 2s linear infinite" }}>
            {[
              { y: 48, w: 40, c: "#ff6b6b" },
              { y: 54, w: 55, c: "#4ecdc4" },
              { y: 60, w: 30, c: "#ffe66d" },
              { y: 66, w: 50, c: "#a8e6cf" },
              { y: 72, w: 35, c: "#ff6b6b" },
              { y: 78, w: 48, c: "#4ecdc4" },
              { y: 84, w: 28, c: "#ffe66d" },
              { y: 90, w: 52, c: "#a8e6cf" },
            ].map((line, i) => (
              <rect key={i} x={56} y={line.y} width={line.w} height="3" rx="1.5" fill={line.c} opacity="0.85"/>
            ))}
          </g>
          <defs>
            <clipPath id="screenClip">
              <rect x="52" y="42" width="74" height="48" rx="3"/>
            </clipPath>
          </defs>

          {/* Screen glare */}
          <path d="M54 44 L70 44 L60 58 L54 58Z" fill="white" opacity="0.06"/>

          {/* Coffee cup next to laptop */}
          <rect x="138" y="84" width="12" height="14" rx="2" fill="#8B4513"/>
          <ellipse cx="144" cy="84" rx="6" ry="2.5" fill="#6B3410"/>
          <path d="M150 89 Q155 91 150 93" stroke="#8B4513" strokeWidth="1.5" fill="none"/>
          {/* Steam */}
          <path d="M141 82 Q140 78 142 75" stroke="rgba(255,255,255,0.4)" strokeWidth="1" fill="none" strokeLinecap="round" style={{ animation: "sitTyping 1.5s ease-in-out infinite" }}/>
          <path d="M145 82 Q144 77 146 74" stroke="rgba(255,255,255,0.3)" strokeWidth="1" fill="none" strokeLinecap="round" style={{ animation: "sitTyping 1.5s ease-in-out 0.3s infinite" }}/>

        </svg>
      </div>

      <div style={{
        position: "absolute", bottom: -14, right: -14,
        width: "100%", height: "100%",
        background: "linear-gradient(135deg,#cc0000,#6b0000)",
        zIndex: 0, boxShadow: "0 0 60px #ff000099, 0 0 120px #cc000055",
      }} />
      <div style={{ position: "relative", zIndex: 2, width: 260, height: 340, overflow: "hidden" }}>
        {/* Base red background */}
        <div style={{ position: "absolute", inset: 0, background: "#cc0000", zIndex: 0 }} />
        <div style={{ position: "absolute", inset: 0, zIndex: 1, opacity: 0.18 }}>
          <WebSVG style={{ width: "180%", height: "180%", marginLeft: "-40%", marginTop: "-40%" }} />
        </div>
        <div style={{ position: "absolute", inset: 0, zIndex: 2 }}>
          <img
            src="/profile.jpg"
            alt="Bradlee Alex"
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "center top",
              display: "block",
            }}
          />
        </div>
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0,
          background: "linear-gradient(to top,rgba(10,0,0,0.97) 0%, rgba(10,0,0,0.7) 60%, transparent 100%)",
          padding: "48px 18px 14px", zIndex: 4,
        }}>
          <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 20, letterSpacing: 4, color: "#fff", textShadow: "0 0 12px #cc0000" }}>BRADLEE ALEX</div>
          <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: 10, letterSpacing: 4, color: "#cc0000", fontWeight: 700 }}>PYTHON DEVELOPER</div>
        </div>
      </div>
      <div style={{ position: "absolute", inset: 0, zIndex: 3, border: "2px solid #cc0000", boxShadow: "0 0 30px #cc000044", pointerEvents: "none" }} />
      {[{ top: -5, left: -5 }, { top: -5, right: -5 }, { bottom: -5, left: -5 }, { bottom: -5, right: -5 }].map((s, i) => (
        <div key={i} style={{ position: "absolute", ...s, width: 10, height: 10, background: "#cc0000", zIndex: 4, boxShadow: "0 0 8px #cc0000" }} />
      ))}
    </div>
  );
}

function TwoMenLaptop() {
  return (
    <svg width="260" height="160" viewBox="0 0 260 160" xmlns="http://www.w3.org/2000/svg"
      style={{ display: "block", filter: "drop-shadow(0 8px 24px rgba(204,0,0,0.18))" }}>
      <defs>
        <radialGradient id="deskGlow" cx="50%" cy="100%" r="60%">
          <stop offset="0%" stopColor="#cc0000" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#cc0000" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Desk */}
      <ellipse cx="130" cy="148" rx="118" ry="10" fill="url(#deskGlow)" />
      <rect x="18" y="132" width="224" height="8" rx="4" fill="#e8ddd4" />
      <rect x="30" y="136" width="200" height="4" rx="2" fill="#d4c8be" />
      {/* Laptop */}
      <rect x="72" y="108" width="116" height="72" rx="3" fill="#2a2a3a" />
      <rect x="76" y="112" width="108" height="64" rx="2" fill="#1a1a2a" />
      <rect x="76" y="112" width="108" height="64" rx="2" fill="none" stroke="#cc000044" strokeWidth="1" />
      <rect x="82" y="120" width="60" height="4" rx="2" fill="#cc0000" opacity="0.7" />
      <rect x="82" y="128" width="40" height="3" rx="1.5" fill="#f7f0e8" opacity="0.4" />
      <rect x="82" y="134" width="50" height="3" rx="1.5" fill="#f7f0e8" opacity="0.3" />
      <rect x="82" y="140" width="35" height="3" rx="1.5" fill="#cc0000" opacity="0.4" />
      <rect x="82" y="146" width="45" height="3" rx="1.5" fill="#f7f0e8" opacity="0.3" />
      <rect x="82" y="152" width="30" height="3" rx="1.5" fill="#f7f0e8" opacity="0.2" />
      <text x="148" y="128" fontSize="9" fill="#cc0000" opacity="0.8" fontFamily="monospace">{"{ }"}</text>
      <text x="148" y="138" fontSize="8" fill="#61dafb" opacity="0.7" fontFamily="monospace">{"</>"}</text>
      <text x="148" y="148" fontSize="8" fill="#f7df1e" opacity="0.6" fontFamily="monospace">{"( )"}</text>
      <rect x="82" y="158" width="6" height="8" rx="1" fill="#cc0000" opacity="0.9">
        <animate attributeName="opacity" values="0.9;0;0.9" dur="1.1s" repeatCount="indefinite" />
      </rect>
      <rect x="72" y="178" width="116" height="6" rx="3" fill="#3a3a4a" />
      <rect x="64" y="182" width="132" height="5" rx="2.5" fill="#2a2a3a" />
      {/* Person Left */}
      <ellipse cx="60" cy="148" rx="28" ry="6" fill="#d4c8be" opacity="0.5" />
      <rect x="46" y="128" width="10" height="26" rx="5" fill="#2a1a0a" transform="rotate(-5,51,128)" />
      <rect x="62" y="128" width="10" height="26" rx="5" fill="#2a1a0a" transform="rotate(5,67,128)" />
      <ellipse cx="50" cy="152" rx="10" ry="5" fill="#1a1a1a" />
      <ellipse cx="68" cy="153" rx="10" ry="5" fill="#1a1a1a" />
      <rect x="42" y="80" width="34" height="52" rx="12" fill="#cc0000" />
      <line x1="59" y1="82" x2="59" y2="130" stroke="#8b0000" strokeWidth="1.5" opacity="0.5" />
      <rect x="53" y="66" width="12" height="18" rx="6" fill="#8B5E3C" />
      <circle cx="59" cy="56" r="18" fill="#8B5E3C" />
      <path d="M41,48 Q42,30 59,28 Q76,30 77,48 Q72,38 59,36 Q46,38 41,48Z" fill="#1a0a00" />
      <ellipse cx="54" cy="53" rx="3.5" ry="4" fill="white" />
      <ellipse cx="64" cy="53" rx="3.5" ry="4" fill="white" />
      <circle cx="54" cy="54" r="2.2" fill="#3a1a00" />
      <circle cx="64" cy="54" r="2.2" fill="#3a1a00" />
      <circle cx="55" cy="52.5" r="0.9" fill="white" />
      <circle cx="65" cy="52.5" r="0.9" fill="white" />
      <path d="M54,62 Q59,66 64,62" stroke="#7a3a1a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M42,90 Q22,105 80,115" stroke="#cc0000" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M42,90 Q22,105 80,115" stroke="#b00000" strokeWidth="8" strokeLinecap="round" fill="none" />
      <ellipse cx="82" cy="116" rx="8" ry="5" fill="#8B5E3C" />
      <path d="M76,95 Q90,110 95,118" stroke="#cc0000" strokeWidth="9" strokeLinecap="round" fill="none" />
      <ellipse cx="97" cy="119" rx="7" ry="4" fill="#8B5E3C" />
      {/* Person Right */}
      <ellipse cx="198" cy="148" rx="28" ry="6" fill="#d4c8be" opacity="0.5" />
      <rect x="184" y="128" width="10" height="26" rx="5" fill="#3a2a1a" transform="rotate(-5,189,128)" />
      <rect x="200" y="128" width="10" height="26" rx="5" fill="#3a2a1a" transform="rotate(5,205,128)" />
      <ellipse cx="188" cy="152" rx="10" ry="5" fill="#1a1a1a" />
      <ellipse cx="206" cy="153" rx="10" ry="5" fill="#1a1a1a" />
      <rect x="182" y="80" width="34" height="52" rx="12" fill="#1a1a2a" />
      <rect x="186" y="90" width="10" height="8" rx="2" fill="#cc0000" opacity="0.6" />
      <rect x="193" y="66" width="12" height="18" rx="6" fill="#C8956A" />
      <circle cx="199" cy="56" r="18" fill="#C8956A" />
      <path d="M181,46 Q184,28 199,26 Q214,28 217,46 Q212,36 199,34 Q186,36 181,46Z" fill="#2a1800" />
      <ellipse cx="194" cy="53" rx="3.5" ry="4" fill="white" />
      <ellipse cx="204" cy="53" rx="3.5" ry="4" fill="white" />
      <circle cx="194" cy="54" r="2.2" fill="#3a2a00" />
      <circle cx="204" cy="54" r="2.2" fill="#3a2a00" />
      <circle cx="195" cy="52.5" r="0.9" fill="white" />
      <circle cx="205" cy="52.5" r="0.9" fill="white" />
      <path d="M193,62 Q199,67 205,62" stroke="#9a6a3a" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M182,95 Q155,105 158,118" stroke="#1a1a2a" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M182,95 Q155,105 158,118" stroke="#0a0a1a" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="157" cy="119" r="5" fill="#C8956A" />
      <rect x="148" y="116" width="12" height="5" rx="2.5" fill="#C8956A" transform="rotate(-15,154,118)" />
      <path d="M216,92 Q230,108 218,120" stroke="#1a1a2a" strokeWidth="9" strokeLinecap="round" fill="none" />
      <ellipse cx="217" cy="121" rx="7" ry="4" fill="#C8956A" />
      {/* Floating code tags */}
      <g opacity="0.65">
        <rect x="8" y="60" width="28" height="16" rx="4" fill="#cc0000" opacity="0.15" stroke="#cc0000" strokeWidth="0.8" />
        <text x="13" y="72" fontSize="7" fill="#cc0000" fontFamily="monospace">def()</text>
        <rect x="224" y="55" width="28" height="16" rx="4" fill="#cc0000" opacity="0.15" stroke="#cc0000" strokeWidth="0.8" />
        <text x="227" y="67" fontSize="7" fill="#cc0000" fontFamily="monospace">{"<App/>"}</text>
        <rect x="100" y="4" width="60" height="16" rx="4" fill="#cc0000" opacity="0.12" stroke="#cc0000" strokeWidth="0.8" />
        <text x="108" y="16" fontSize="7" fill="#cc0000" fontFamily="monospace">Python 🐍</text>
      </g>
      {/* Speech bubbles */}
      <rect x="4" y="10" width="58" height="28" rx="8" fill="white" stroke="#cc0000" strokeWidth="1.2" opacity="0.9" />
      <polygon points="28,38 20,44 36,38" fill="white" stroke="#cc0000" strokeWidth="1" strokeLinejoin="round" />
      <text x="10" y="24" fontSize="6.5" fill="#cc0000" fontFamily="'Barlow',sans-serif" fontWeight="700">Let's build</text>
      <text x="10" y="33" fontSize="6.5" fill="#0a0a1a" fontFamily="'Barlow',sans-serif">something! 🚀</text>
      <rect x="196" y="10" width="58" height="28" rx="8" fill="white" stroke="#cc0000" strokeWidth="1.2" opacity="0.9" />
      <polygon points="220,38 208,38 216,44" fill="white" stroke="#cc0000" strokeWidth="1" strokeLinejoin="round" />
      <text x="200" y="24" fontSize="6.5" fill="#cc0000" fontFamily="'Barlow',sans-serif" fontWeight="700">Full Stack</text>
      <text x="200" y="33" fontSize="6.5" fill="#0a0a1a" fontFamily="'Barlow',sans-serif">Dev vibes! 💻</text>
    </svg>
  );
}

export default function Hero() {
  const [typedText, setTyped] = useState("");
  const [webShots, setWebShots] = useState([]);
  const sectionRef = useRef(null);
  const pidRef = useRef(0);
  const fullText = "Python Full Stack Developer";

  useEffect(() => {
    let i = 0;
    const iv = setInterval(() => { setTyped(fullText.slice(0, i)); i++; if (i > fullText.length) clearInterval(iv); }, 80);
    return () => clearInterval(iv);
  }, []);

  const handleClick = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const id = ++pidRef.current;
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    setWebShots(p => [...p, { id, x, y }]);
    setTimeout(() => setWebShots(p => p.filter(s => s.id !== id)), 850);
  };

  return (
    <section ref={sectionRef} id="home" onClick={handleClick} style={{
      minHeight: "100vh", display: "flex", alignItems: "center",
      position: "relative", overflow: "hidden",
      background: "linear-gradient(135deg,#f7f0e8 0%,#fff0f0 50%,#f7f0e8 100%)",
      paddingTop: 64, cursor: "crosshair",
    }}>
      <WebCorner pos="topLeft" />
      <WebCorner pos="topRight" />
      <WebCorner pos="bottomLeft" />
      <WebCorner pos="bottomRight" />

      {/* Spinning bg web */}
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 900, height: 900, opacity: 0.05, animation: "spinWeb 60s linear infinite", pointerEvents: "none" }}>
        <WebSVG style={{ width: "100%", height: "100%" }} />
      </div>

      <HeroOrbs />
      {webShots.map(s => <WebShot key={s.id} x={s.x} y={s.y} />)}

      {/* LEFT */}
      <div className="hero-content" style={{ position: "relative", zIndex: 10, padding: "0 4vw 0 8vw", flex: 1, maxWidth: "55%", animation: "slideIn 0.8s ease 0.2s both" }}>
        <div className="hero-badge" style={{ display: "inline-block", background: "#cc0000", color: "#fff", padding: "4px 16px", fontSize: 12, letterSpacing: 4, fontFamily: "'Barlow', sans-serif", fontWeight: 700, marginBottom: 24, boxShadow: "4px 4px 0 #8b000066" }}>
          ✦ AVAILABLE FOR HIRE ✦
        </div>

        <h1 className="hero-text" style={{ fontSize: "clamp(72px,9vw,140px)", lineHeight: 0.88, color: "#0a0a1a", letterSpacing: -2, fontFamily: "'Bebas Neue', cursive", marginBottom: 6 }}>
          <span style={{ display: "inline-block", whiteSpace: "nowrap", position: "relative" }}>
            BRADLE
            <span style={{ position: "relative", display: "inline" }}>
              E
              <svg style={{ position: "absolute", top: "10px", right: "-10px", width: "clamp(300px,50vw,620px)", height: "clamp(20px,3vw,40px)", overflow: "visible", pointerEvents: "none", zIndex: 9, transform: "scaleX(-1)" }} viewBox="0 0 600 30">
                <path d="M 0 5 Q 150 18 300 8 Q 450 0 600 12" stroke="#cc0000" strokeWidth="1.2" fill="none" opacity="0.7" strokeDasharray="600" strokeDashoffset="600" style={{ animation: "drawLine 1.8s ease 1s forwards" }} />
                <path d="M 0 10 Q 200 22 400 6 Q 500 2 600 16" stroke="#cc0000" strokeWidth="0.6" fill="none" opacity="0.35" strokeDasharray="600" strokeDashoffset="600" style={{ animation: "drawLine 2s ease 1.2s forwards" }} />
              </svg>
            </span>
          </span>
          <br />
          <span style={{ color: "#cc0000", textShadow: "4px 4px 0 #8b000033", WebkitTextStroke: "2px #cc0000" }}>ALEX</span>
        </h1>

        <div className="hero-subtitle" style={{ fontSize: "clamp(14px,1.8vw,22px)", color: "#cc0000", fontFamily: "'Barlow', sans-serif", fontWeight: 300, letterSpacing: 6, marginTop: 16, marginBottom: 24, textTransform: "uppercase", whiteSpace: "nowrap" }}>
          {typedText}
        </div>

        <p className="hero-desc" style={{ fontFamily: "'Barlow', sans-serif", fontSize: 17, color: "#443333aa", maxWidth: 460, lineHeight: 1.8, marginBottom: 32, fontWeight: 400, animation: "fadeUp 0.8s ease 0.7s both" }}>
          Crafting extraordinary digital experiences with the precision of a web-slinger and the speed of a superhero.
        </p>

        <div className="hero-buttons" style={{ display: "flex", gap: 16, animation: "fadeUp 0.8s ease 0.9s both", marginBottom: 40 }}>
          <button className="cta-btn" onClick={e => { e.stopPropagation(); document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{ background: "#cc0000", color: "#fff", border: "none", cursor: "pointer", padding: "16px 36px", fontSize: 16, letterSpacing: 3, fontFamily: "'Bebas Neue', cursive", boxShadow: "4px 6px 0 #8b0000" }}>
            <span>VIEW PROJECTS</span>
          </button>
          <button className="cta-btn" onClick={e => { e.stopPropagation(); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }}
            style={{ background: "transparent", color: "#cc0000", border: "2px solid #cc0000", cursor: "pointer", padding: "16px 36px", fontSize: 16, letterSpacing: 3, fontFamily: "'Bebas Neue', cursive" }}>
            <span style={{ color: "inherit" }}>CONTACT ME</span>
          </button>
        </div>


      </div>

      {/* RIGHT */}
      <div className="hero-photo" style={{ position: "relative", flex: 1, maxWidth: "45%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 6vw 0 2vw", gap: 24, zIndex: 5 }}>
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 520, height: 520, animation: "spinWeb 22s linear infinite", pointerEvents: "none", zIndex: 0 }}>
          <WebSVG style={{ width: "100%", height: "100%", opacity: 0.1 }} />
        </div>

        <PhotoFrame />

        {/* Tech stack cards */}
        <div style={{ display: "flex", gap: 12, zIndex: 2, flexWrap: "wrap", justifyContent: "center" }}>
          {[
            {
              label: "Python", sub: "Expert", bg: "#cc0000", fg: "#fff",
              logo: (
                <svg viewBox="0 0 256 255" width="28" height="28">
                  <defs>
                    <linearGradient id="pyTop" x1="12%" y1="12%" x2="75%" y2="88%">
                      <stop offset="0%" stopColor="#387EB8"/>
                      <stop offset="100%" stopColor="#366994"/>
                    </linearGradient>
                    <linearGradient id="pyBot" x1="15%" y1="15%" x2="80%" y2="80%">
                      <stop offset="0%" stopColor="#FFE052"/>
                      <stop offset="100%" stopColor="#FFC331"/>
                    </linearGradient>
                  </defs>
                  <path fill="url(#pyTop)" d="M126.9 0C62.2 0 66 28.3 66 28.3l.1 29.3h62v8.8H41.1S0 61.6 0 127c0 65.3 36.1 63 36.1 63h21.5v-30.3s-1.2-36.1 35.5-36.1h61.2s34.3.6 34.3-33.2V34.8S194.2 0 126.9 0zm-34 19.6c6.1 0 11.1 5 11.1 11.2 0 6.1-5 11.1-11.1 11.1-6.2 0-11.2-5-11.2-11.1 0-6.2 5-11.2 11.2-11.2z"/>
                  <path fill="url(#pyBot)" d="M128.9 254.6c64.7 0 60.9-28.3 60.9-28.3l-.1-29.3h-62v-8.8h87.1s41.1 4.4 41.1-61.5c0-65.3-36.1-63-36.1-63h-21.5v30.3s1.2 36.1-35.5 36.1H101.6s-34.3-.6-34.3 33.2v55.6s-5.2 35.7 61.6 35.7zm34-19.6c-6.1 0-11.1-5-11.1-11.2 0-6.1 5-11.1 11.1-11.1 6.2 0 11.2 5 11.2 11.1 0 6.2-5 11.2-11.2 11.2z"/>
                </svg>
              ),
            },
            {
              label: "React", sub: "Advanced", bg: "#fff", fg: "#cc0000",
              logo: (
                <svg viewBox="0 0 841.9 595.3" width="34" height="24">
                  <g fill="#61DAFB">
                    <circle cx="420.9" cy="296.5" r="45.7"/>
                    <path d="M420.9 142.6c-5.5 0-11 .3-16.4.9-41.9-66.4-90.9-105.1-119.7-89-28.4 15.9-28 77.6 1.7 155.5-58.1 20.1-95.1 51.9-95.1 83.4 0 31.6 37 63.3 95.1 83.4-29.7 77.9-30 139.6-1.7 155.5 28.8 16.1 77.8-22.6 119.7-89 5.4.6 10.9.9 16.4.9 5.5 0 11-.3 16.4-.9 41.9 66.4 90.9 105.1 119.7 89 28.4-15.9 28-77.6-1.7-155.5 58.1-20.1 95.1-51.9 95.1-83.4 0-31.6-37-63.3-95.1-83.4 29.7-77.9 30-139.6 1.7-155.5-28.8-16.1-77.8 22.6-119.7 89-5.4-.6-10.9-.9-16.4-.9zm0 26c4.9 0 9.7.2 14.6.6-25.5 39.4-51 89.2-73 147.9-21.9-7.7-42.3-17.1-60.6-27.9 2.6-53.1 28.2-100.2 54.7-130.9 20.9-25.5 43.3-39.7 64.3-39.7zm0 256c-21 0-43.4-14.2-64.3-39.7-26.5-30.7-52.1-77.8-54.7-130.9 18.3-10.8 38.7-20.2 60.6-27.9 22 58.7 47.5 108.5 73 147.9-4.9.4-9.7.6-14.6.6z"/>
                  </g>
                </svg>
              ),
            },
            {
              label: "Django", sub: "Experienced", bg: "#cc0000", fg: "#fff",
              logo: (
                <svg viewBox="0 0 256 326" width="22" height="28">
                  <path fill="#fff" d="M114.2 0h49.6v241.8c-25.5 4.9-44.2 6.8-64.5 6.8-60.7 0-92.4-27.4-92.4-80 0-50.7 33.9-83.6 86.5-83.6 8.2 0 14.4.6 20.8 2.4V0zm0 129.1c-5.6-1.8-10.3-2.5-16.2-2.5-25.4 0-40 15.6-40 43 0 26.7 13.9 41.4 39.5 41.4 5.2 0 9.5-.3 16.7-1.2v-80.7zM222.7 84.6v122.6c0 42.3-3.1 62.6-12.4 80.1-8.7 16.9-20.2 27.6-43.9 39.3l-46-21.8c23.7-11.1 35.2-20.9 42.9-36 7.9-15.4 10.4-33.2 10.4-80.1V84.6h49z"/>
                </svg>
              ),
            },
            {
              label: "MySQL", sub: "Proficient", bg: "#fff", fg: "#cc0000",
              logo: (
                <svg viewBox="0 0 139 103" width="34" height="25">
                  <path fill="#00758F" d="M86.7 74.8c-5.5-.1-9.7 1.2-13.2 2.6l-1.9 1.9c-2.1 2.4-1.8 5.8 0 8.3 2.9 4.3 9.5 5.1 14 3.2 4-1.7 6.8-5.4 6.5-9.8-.3-3.4-2.7-5.9-5.4-6.2z"/>
                  <path fill="#F29111" d="M138.6 93.8c-2.2-5.1-6.7-8.5-11.3-11.2-8.7-5-19.6-7.6-30.3-5.5-5.1 1-10 3.4-13.4 7.3-3.2 3.7-4.8 8.6-3.8 13.3 1.3 6.1 6.6 10.6 12.4 12.5 7.6 2.5 16.3 1.4 23.2-2.4 3.3-1.9 6.3-4.5 7.9-8 .6-1.3.8-2.8.6-4.2-.4-2.5-2.4-4.4-4.5-5.6-5.5-3.2-12.5-2.8-18.3-.7-2.2.8-4.4 2-5.7 4-.5.8-.8 1.7-.7 2.6.2 1.8 1.8 3 3.3 3.8 3.3 1.7 7.3 2.1 10.9 1.1 1.5-.4 3.1-1.2 3.9-2.6.3-.6.4-1.4.1-2-.3-.6-.9-1-1.6-1.2-2.3-.7-4.9.1-6.7 1.5"/>
                  <path fill="#00758F" d="M0 0v103h20.4V62.2h.4l21.9 40.8h13.8l22-40.8h.3V103H99V0H77.3L54.6 44.6 31.7 0z"/>
                </svg>
              ),
            },
          ].map(({ label, sub, bg, fg, logo }, i) => (
            <div key={label} style={{
              background: bg, padding: "12px 16px", minWidth: 82, textAlign: "center",
              border: "2px solid #cc0000", boxShadow: "0 4px 16px #cc000033",
              cursor: "default", transition: "all 0.25s",
              animation: `cardFlipIn 0.65s ease ${1.5 + i * 0.13}s both`,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px) scale(1.08)"; e.currentTarget.style.boxShadow = "0 0 28px #cc0000bb,0 8px 20px #cc000055"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 16px #cc000033"; }}
            >
              <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 32, marginBottom: 6 }}>{logo}</div>
              <div style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 14, letterSpacing: 2, color: fg }}>{label}</div>
              <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: 9, letterSpacing: 2, color: fg, fontWeight: 700, opacity: 0.75 }}>{sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div style={{ position: "absolute", bottom: 24, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, fontFamily: "'Barlow', sans-serif", fontSize: 10, letterSpacing: 4, color: "#cc000066", textTransform: "uppercase", zIndex: 5, pointerEvents: "none" }}>
        <span>SCROLL DOWN</span>
        <div style={{ fontSize: 14, animation: "pulse 1.5s infinite", color: "#cc000099" }}>↓</div>
      </div>
    </section>
  );
}
