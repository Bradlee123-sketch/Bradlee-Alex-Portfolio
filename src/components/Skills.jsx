import { useState, useEffect } from "react";
import { SKILLS } from "../data/index.js";
import { WebCorner } from "./WebElements.jsx";

function SkillBar({ name, level, color, i }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setW(level), 400 + i * 150);
    return () => clearTimeout(t);
  }, [level, i]);

  return (
    <div style={{ marginBottom: 32, animation: `fadeUp 0.6s ease ${i * 0.1}s both` }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
        <span style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 700, fontSize: 16, letterSpacing: 2, color: "#0a0a1a", textTransform: "uppercase" }}>{name}</span>
        <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 22, color: "#cc0000" }}>{level}%</span>
      </div>
      <div style={{ position: "relative", height: 44, background: "rgba(10,10,26,0.06)", borderRadius: 4, border: "1px solid rgba(10,10,26,0.08)", overflow: "visible" }}>
        <div style={{ height: "100%", width: `${w}%`, background: `linear-gradient(90deg,#cc000018,${color}28)`, borderRadius: 4, transition: "width 1.5s ease" }} />
        <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(90deg,transparent 0px,transparent 18px,rgba(0,0,0,0.04) 18px,rgba(0,0,0,0.04) 20px)", borderRadius: 4, pointerEvents: "none" }} />
        <div style={{ position: "absolute", bottom: 8, left: 0, height: 1, background: `linear-gradient(90deg,#cc000044,${color}66)`, width: `${w}%`, transition: "width 1.5s ease" }} />

        {/* Flame runner */}
        <div style={{ position: "absolute", left: `calc(${w}% - 18px)`, top: "50%", transform: "translateY(-70%)", transition: "left 1.5s ease", zIndex: 10 }}>
          <svg width="36" height="48" viewBox="0 0 36 48">
            <style>{`
              @keyframes fl1{0%,100%{d:path("M18 46 C10 38 6 30 8 22 C10 14 14 12 12 6 C16 10 14 16 18 18 C22 16 20 10 24 6 C22 12 26 14 28 22 C30 30 26 38 18 46Z")}50%{d:path("M18 46 C11 39 7 31 9 23 C11 15 13 13 13 7 C17 11 15 17 18 18 C21 17 19 11 23 7 C23 13 25 15 27 23 C29 31 25 39 18 46Z")}}
              @keyframes fl2{0%,100%{d:path("M18 40 C13 34 11 27 13 21 C15 16 17 15 16 11 C19 14 17 19 18 21 C19 19 17 14 20 11 C19 15 21 16 23 21 C25 27 23 34 18 40Z")}50%{d:path("M18 40 C12 33 10 26 13 20 C15 15 18 14 15 10 C19 13 16 18 18 21 C20 18 17 13 21 10 C18 14 22 15 23 20 C26 26 24 33 18 40Z")}}
              @keyframes fl3{0%,100%{d:path("M18 34 C15 29 14 24 16 20 C17 17 18 17 18 14 C19 17 18 20 18 22 C18 20 17 17 19 14 C19 17 20 17 21 20 C22 24 21 29 18 34Z")}50%{d:path("M18 34 C14 28 13 23 15 19 C17 16 19 16 17 13 C19 16 17 19 18 22 C19 19 19 16 21 13 C19 16 19 16 21 19 C23 23 22 28 18 34Z")}}
            `}</style>
            <path style={{ animation: "fl1 0.4s ease-in-out infinite", fill: color, opacity: 0.9 }} d="M18 46 C10 38 6 30 8 22 C10 14 14 12 12 6 C16 10 14 16 18 18 C22 16 20 10 24 6 C22 12 26 14 28 22 C30 30 26 38 18 46Z" />
            <path style={{ animation: "fl2 0.3s ease-in-out infinite 0.1s", fill: "#ff6600", opacity: 0.85 }} d="M18 40 C13 34 11 27 13 21 C15 16 17 15 16 11 C19 14 17 19 18 21 C19 19 17 14 20 11 C19 15 21 16 23 21 C25 27 23 34 18 40Z" />
            <path style={{ animation: "fl3 0.25s ease-in-out infinite 0.05s", fill: "#ffdd00", opacity: 0.9 }} d="M18 34 C15 29 14 24 16 20 C17 17 18 17 18 14 C19 17 18 20 18 22 C18 20 17 17 19 14 C19 17 20 17 21 20 C22 24 21 29 18 34Z" />
            <ellipse cx="18" cy="22" rx="3" ry="5" fill="white" opacity="0.6" />
            <ellipse cx="18" cy="44" rx="8" ry="3" fill={color} opacity="0.2" />
          </svg>
        </div>
        <div style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", fontSize: 16, opacity: 0.3 }}>🏁</div>
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: "100px 8vw", background: "#f7f0e8", position: "relative", overflow: "hidden" }}>
      <WebCorner pos="topRight" />
      <WebCorner pos="bottomLeft" />
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ fontSize: 11, letterSpacing: 6, color: "#cc0000", fontFamily: "'Barlow', sans-serif", marginBottom: 12 }}>// POWER LEVELS</div>
          <h2 style={{ fontSize: "clamp(42px,6vw,90px)", color: "#0a0a1a", lineHeight: 0.95, fontFamily: "'Bebas Neue', cursive" }}>
            MY <span style={{ color: "#cc0000" }}>SKILLS</span>
          </h2>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          {SKILLS.map((s, i) => <SkillBar key={s.name} {...s} i={i} />)}
        </div>
      </div>
    </section>
  );
}
