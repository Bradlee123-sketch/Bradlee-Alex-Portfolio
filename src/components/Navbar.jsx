import { useState } from "react";
import { NAV_ITEMS } from "../data/index.js";

export default function Navbar({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const go = (item) => {
    setMenuOpen(false);
    document.getElementById(item.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        background: "rgba(247,240,232,0.96)", backdropFilter: "blur(12px)",
        borderBottom: "2px solid #cc000022",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 5vw", height: 64,
        boxShadow: "0 2px 30px rgba(204,0,0,0.08)",
      }}>
        <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 22, letterSpacing: 2, color: "#0a0a1a" }}>
          BRADLEE<span style={{ color: "#cc0000" }}>.</span>DEV
        </span>

        <div className="nav-links-desktop" style={{ display: "flex", gap: 36 }}>
          {NAV_ITEMS.map(item => (
            <button
              key={item}
              onClick={() => go(item)}
              className={`nav-item${active === item.toLowerCase() ? " active" : ""}`}
              style={{
                background: "none", border: "none", cursor: "pointer",
                fontSize: 14, fontFamily: "'Barlow', sans-serif",
                fontWeight: 600, letterSpacing: 2, textTransform: "uppercase",
                color: active === item.toLowerCase() ? "#cc0000" : "#0a0a1a",
                padding: "4px 0",
              }}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Hamburger — mobile only */}
        <button
          className="hamburger-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none", background: "none", border: "none", cursor: "pointer",
            padding: 8, flexDirection: "column", gap: 5,
            alignItems: "center", justifyContent: "center",
          }}
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{
              display: "block", width: 24, height: 2.5,
              background: "#cc0000", borderRadius: 2, transition: "all 0.3s",
              transform: i === 0 && menuOpen ? "rotate(45deg) translateY(7.5px)"
                       : i === 2 && menuOpen ? "rotate(-45deg) translateY(-7.5px)" : "none",
              opacity: i === 1 && menuOpen ? 0 : 1,
            }} />
          ))}
        </button>
      </nav>

      {/* Mobile fullscreen menu */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
        background: "#0a0a1a", zIndex: 999,
        display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8,
        transform: menuOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.4s cubic-bezier(0.77,0,0.175,1)",
        pointerEvents: menuOpen ? "all" : "none",
      }}>
        <div style={{
          position: "absolute", inset: 0, opacity: 0.06,
          backgroundImage: "radial-gradient(circle,#cc0000 1px,transparent 1px)",
          backgroundSize: "40px 40px", pointerEvents: "none",
        }} />
        {NAV_ITEMS.map((item, i) => (
          <button key={item} onClick={() => go(item)} style={{
            background: "none", border: "none", cursor: "pointer",
            fontFamily: "'Bebas Neue', cursive",
            fontSize: "clamp(42px,10vw,72px)", letterSpacing: 6,
            color: active === item.toLowerCase() ? "#cc0000" : "#f7f0e8",
            transition: "color 0.2s, transform 0.2s", padding: "8px 40px",
            transform: menuOpen ? "translateY(0)" : "translateY(30px)",
            opacity: menuOpen ? 1 : 0,
            transitionDelay: menuOpen ? `${i * 0.07}s` : "0s",
          }}>
            {item}
          </button>
        ))}
        <div style={{
          position: "absolute", bottom: 32,
          fontFamily: "'Barlow', sans-serif", fontSize: 11,
          letterSpacing: 4, color: "#cc000066", textTransform: "uppercase",
        }}>
          BRADLEE.DEV · 2026
        </div>
      </div>
    </>
  );
}
