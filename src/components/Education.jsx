import { useEffect, useRef, useState } from "react";
import { EDUCATION } from "../data/index.js";
import { WebCorner } from "./WebElements.jsx";

function RoadmapCard({ edu, i, isVisible }) {
  const isLeft = i % 2 === 0;
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{
      display: "flex",
      justifyContent: isLeft ? "flex-start" : "flex-end",
      position: "relative",
      marginBottom: 64,
      opacity: isVisible ? 1 : 0,
      transform: isVisible
        ? "translateX(0)"
        : `translateX(${isLeft ? "-60px" : "60px"})`,
      transition: `opacity 0.7s ease ${i * 0.25}s, transform 0.7s ease ${i * 0.25}s`,
    }}>
      {/* Card */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: "44%",
          background: hovered
            ? "rgba(204,0,0,0.08)"
            : "rgba(247,240,232,0.03)",
          border: `1.5px solid ${hovered ? "#cc0000aa" : "#cc000033"}`,
          padding: "28px 32px",
          position: "relative",
          backdropFilter: "blur(12px)",
          transition: "all 0.35s ease",
          transform: hovered ? "translateY(-4px)" : "none",
          boxShadow: hovered ? "0 12px 40px #cc000033" : "none",
        }}
      >
        {/* Top accent line */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 2,
          background: `linear-gradient(90deg, ${isLeft ? "#cc0000, transparent" : "transparent, #cc0000"})`,
        }} />

        {/* Year badge — pops out toward center line */}
        <div style={{
          position: "absolute",
          top: 24,
          [isLeft ? "right" : "left"]: -80,
          background: "#cc0000",
          color: "#fff",
          fontFamily: "'Bebas Neue', cursive",
          fontSize: 13,
          letterSpacing: 2,
          padding: "4px 10px",
          whiteSpace: "nowrap",
          boxShadow: "0 0 16px #cc000066",
        }}>
          {edu.year}
        </div>

        {/* Icon + title */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
          <div style={{
            width: 48, height: 48, flexShrink: 0,
            background: "#cc000022", border: "2px solid #cc000055",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 22, boxShadow: "0 0 14px #cc000033",
            transition: "all 0.3s",
            ...(hovered ? { background: "#cc000044", boxShadow: "0 0 22px #cc000066" } : {}),
          }}>
            {edu.icon}
          </div>
          <div>
            <h3 style={{
              fontFamily: "'Bebas Neue', cursive", fontSize: 22,
              color: "#f7f0e8", letterSpacing: 1, lineHeight: 1, margin: 0,
            }}>{edu.degree}</h3>
            <div style={{
              fontFamily: "'Barlow', sans-serif", fontSize: 12,
              color: "#cc0000", fontWeight: 700, letterSpacing: 1.5,
              marginTop: 4, textTransform: "uppercase",
            }}>{edu.institution}</div>
          </div>
        </div>

        {/* Score badge */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
          <div style={{
            background: "#cc0000", color: "#fff",
            padding: "3px 14px",
            fontFamily: "'Bebas Neue', cursive", fontSize: 16, letterSpacing: 2,
          }}>
            ⭐ {edu.cgpa.includes("%") ? "PERCENTAGE" : "CGPA"}: {edu.cgpa}
          </div>
        </div>

        <p style={{
          fontFamily: "'Barlow', sans-serif", color: "#888",
          fontSize: 14, lineHeight: 1.75, marginBottom: 18, fontWeight: 300,
        }}>{edu.desc}</p>

        {/* Tags */}
        <div style={{ display: "flex", gap: 7, flexWrap: "wrap" }}>
          {edu.tags.map(tag => (
            <span key={tag} style={{
              fontFamily: "'Barlow', sans-serif", fontSize: 10,
              letterSpacing: 2, color: "#cc0000",
              border: "1px solid #cc000044", padding: "3px 10px",
              fontWeight: 600, textTransform: "uppercase",
              transition: "all 0.2s",
              ...(hovered ? { borderColor: "#cc0000aa", color: "#ff4444" } : {}),
            }}>{tag}</span>
          ))}
        </div>
      </div>

      {/* Connector arrow pointing to center line */}
      <div style={{
        position: "absolute",
        top: 32,
        [isLeft ? "right" : "left"]: "calc(56% - 12px)",
        width: 0, height: 0,
        borderTop: "8px solid transparent",
        borderBottom: "8px solid transparent",
        [isLeft ? "borderLeft" : "borderRight"]: `10px solid ${hovered ? "#cc0000aa" : "#cc000044"}`,
        transition: "border-color 0.3s",
        zIndex: 2,
      }} />
    </div>
  );
}

export default function Education() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [lineH, setLineH] = useState(0);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  // Animate the center line growing downward
  useEffect(() => {
    if (!visible) return;
    let start = null;
    const totalH = 100; // percent
    const duration = 1200;
    const step = (ts) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      setLineH(Math.round(progress * totalH));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible]);

  return (
    <section id="education" ref={sectionRef} style={{
      padding: "100px 8vw",
      background: "linear-gradient(180deg,#0a0a1a 0%,#1a0005 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <WebCorner pos="topRight" />
      <WebCorner pos="bottomLeft" />
      <div style={{
        position: "absolute", inset: 0, opacity: 0.04,
        backgroundImage: "radial-gradient(circle,#cc0000 1px,transparent 1px)",
        backgroundSize: "40px 40px", pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 960, margin: "0 auto" }}>

        {/* Heading */}
        <div style={{ textAlign: "center", marginBottom: 80 }}>
          <div style={{
            fontSize: 11, letterSpacing: 6, color: "#cc0000",
            fontFamily: "'Barlow', sans-serif", marginBottom: 12, textTransform: "uppercase",
          }}>
            // ORIGIN TRAINING
          </div>
          <h2 style={{
            fontSize: "clamp(42px,6vw,90px)", color: "#f7f0e8",
            lineHeight: 0.95, fontFamily: "'Bebas Neue', cursive", margin: 0,
          }}>
            MY <span style={{ color: "#cc0000" }}>EDUCATION</span>
          </h2>
        </div>

        {/* Roadmap container */}
        <div style={{ position: "relative" }}>

          {/* ── CARDS + LINE WRAPPER — line stops here ── */}
          <div style={{ position: "relative" }}>

            {/* Background track line — only inside this wrapper */}
            <div style={{
              position: "absolute", left: "50%", top: 0,
              width: 2, height: "100%",
              background: "rgba(204,0,0,0.15)",
              transform: "translateX(-50%)",
            }} />
            {/* Animated growing line */}
            <div style={{
              position: "absolute", left: "50%", top: 0,
              width: 2, height: `${lineH}%`,
              background: "linear-gradient(180deg,#cc0000,#ff4444,#cc0000)",
              transform: "translateX(-50%)",
              boxShadow: "0 0 12px #cc000088",
              transition: "height 0.05s linear",
            }} />

            {/* ── START NODE ── */}
            <div style={{
              position: "absolute", left: "50%", top: -10,
              transform: "translateX(-50%)",
              zIndex: 4,
            }}>
              <div style={{
                width: 20, height: 20, borderRadius: "50%",
                background: "#cc0000", boxShadow: "0 0 20px #cc0000",
                opacity: visible ? 1 : 0, transition: "opacity 0.5s",
              }} />
            </div>

            {/* Cards */}
            {EDUCATION.map((edu, i) => (
              <RoadmapCard key={i} edu={edu} i={i} isVisible={visible} />
            ))}

          </div>
          {/* ↑ Line ends here — nothing below bleeds into Journey Continues ↑ */}

          {/* ── END NODE + JOURNEY CONTINUES ── */}
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center",
            gap: 0, position: "relative", zIndex: 4,
            opacity: visible ? 1 : 0,
            transition: `opacity 0.8s ease ${EDUCATION.length * 0.25 + 0.4}s`,
          }}>
            {/* Pulsing end dot */}
            <div style={{ position: "relative", width: 28, height: 28, marginBottom: 0 }}>
              {/* Outer pulse rings */}
              <div style={{
                position: "absolute", inset: -8, borderRadius: "50%",
                border: "1.5px solid #cc000066",
                animation: "pulse 2s ease-out infinite",
              }} />
              <div style={{
                position: "absolute", inset: -16, borderRadius: "50%",
                border: "1px solid #cc000033",
                animation: "pulse 2s ease-out 0.5s infinite",
              }} />
              <div style={{
                position: "absolute", inset: -24, borderRadius: "50%",
                border: "1px solid #cc000018",
                animation: "pulse 2s ease-out 1s infinite",
              }} />
              {/* Core dot */}
              <div style={{
                width: 28, height: 28, borderRadius: "50%",
                background: "radial-gradient(circle at 35% 35%, #ff4444, #cc0000)",
                boxShadow: "0 0 24px #cc0000, 0 0 48px #cc000055",
                position: "relative", zIndex: 2,
              }} />
            </div>

            {/* Dashed continuation line below dot */}
            <div style={{
              width: 2, height: 50,
              background: "repeating-linear-gradient(180deg, #cc000088 0px, #cc000088 8px, transparent 8px, transparent 16px)",
              marginTop: 8,
            }} />

            {/* JOURNEY CONTINUES text with letter animation */}
            <div style={{
              marginTop: 16,
              fontFamily: "'Bebas Neue', cursive",
              fontSize: 18, letterSpacing: 8,
              color: "#cc0000",
              textShadow: "0 0 20px #cc000088",
              animation: "journeyGlow 2.5s ease-in-out infinite",
              display: "flex", alignItems: "center", gap: 12,
            }}>
              {/* Left arrow */}
              <span style={{ fontSize: 14, opacity: 0.6, animation: "arrowPulse 1.2s ease-in-out infinite" }}>▶</span>
              JOURNEY CONTINUES
              <span style={{ fontSize: 14, opacity: 0.6, animation: "arrowPulse 1.2s ease-in-out 0.6s infinite" }}>▶</span>
            </div>

            {/* Subtle tagline */}
            <div style={{
              marginTop: 10, fontFamily: "'Barlow', sans-serif",
              fontSize: 11, letterSpacing: 4, color: "rgba(204,0,0,0.4)",
              fontWeight: 600, textTransform: "uppercase",
            }}>
              The story isn't over yet...
            </div>
          </div>

          {/* Inject keyframes for journey animations */}
          <style>{`
            @keyframes journeyGlow {
              0%, 100% { text-shadow: 0 0 10px #cc000066; opacity: 0.8; }
              50%       { text-shadow: 0 0 28px #cc0000cc, 0 0 50px #cc000055; opacity: 1; }
            }
            @keyframes arrowPulse {
              0%, 100% { transform: translateX(0); opacity: 0.4; }
              50%       { transform: translateX(4px); opacity: 1; }
            }
          `}</style>

        </div>
      </div>
    </section>
  );
}
