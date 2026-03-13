import { useState } from "react";

const SOCIALS = [
  {
    name: "GitHub",
    href: "https://github.com/bradlee-alex",
    color: "#ffffff",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/bradlee-alex",
    color: "#0077b5",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
      </svg>
    ),
  },
  {
    name: "Instagram",
    href: "https://instagram.com/bradlee_alex",
    color: "#e1306c",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
      </svg>
    ),
  },
  {
    name: "X / Twitter",
    href: "https://twitter.com/bradlee_alex",
    color: "#1da1f2",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.736l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:bradlee@example.com",
    color: "#cc0000",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>
      </svg>
    ),
  },
];

const NAV_LINKS = ["Home", "About", "Education", "Skills", "Projects", "Contact"];

function SocialIcon({ social }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      title={social.name}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex", alignItems: "center", justifyContent: "center",
        width: 48, height: 48, borderRadius: "50%",
        background: hovered ? social.color : "rgba(255,255,255,0.05)",
        border: `1.5px solid ${hovered ? social.color : "rgba(255,255,255,0.12)"}`,
        color: hovered ? "#fff" : "rgba(255,255,255,0.55)",
        textDecoration: "none",
        transition: "all 0.28s cubic-bezier(.4,0,.2,1)",
        transform: hovered ? "translateY(-5px) scale(1.12)" : "none",
        boxShadow: hovered ? `0 8px 24px ${social.color}55` : "none",
        cursor: "pointer",
      }}
    >
      {social.icon}
    </a>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      background: "linear-gradient(180deg,#0a0a1a 0%,#050510 100%)",
      borderTop: "2px solid #cc0000",
      position: "relative", overflow: "hidden",
      fontFamily: "'Barlow', sans-serif",
    }}>

      {/* Red glow line */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 1,
        background: "linear-gradient(90deg,transparent,#cc0000,#ff4444,#cc0000,transparent)",
        boxShadow: "0 0 20px #cc000088",
      }} />

      {/* Subtle web bg */}
      <div style={{ position: "absolute", inset: 0, opacity: 0.04, pointerEvents: "none" }}>
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="footerWeb" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
              <line x1="30" y1="0" x2="30" y2="60" stroke="#cc0000" strokeWidth="0.5"/>
              <line x1="0" y1="30" x2="60" y2="30" stroke="#cc0000" strokeWidth="0.5"/>
              <line x1="0" y1="0" x2="60" y2="60" stroke="#cc0000" strokeWidth="0.4"/>
              <line x1="60" y1="0" x2="0" y2="60" stroke="#cc0000" strokeWidth="0.4"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#footerWeb)"/>
        </svg>
      </div>

      {/* Main content */}
      <div style={{ position: "relative", zIndex: 2, maxWidth: 1100, margin: "0 auto", padding: "60px 8vw 32px" }}>

        {/* Top 3-column grid */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 48, justifyContent: "space-between", marginBottom: 52 }}>

          {/* Brand */}
          <div style={{ flex: "1 1 240px", minWidth: 200 }}>
            <div style={{
              fontFamily: "'Bebas Neue', cursive", fontSize: 38, letterSpacing: 4,
              background: "linear-gradient(135deg,#ff4444,#cc0000,#8b0000)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              lineHeight: 1, marginBottom: 6,
            }}>
              BRADLEE ALEX
            </div>
            <div style={{ fontSize: 11, letterSpacing: 5, color: "#cc0000", fontWeight: 700, marginBottom: 16 }}>
              PYTHON · FULL STACK DEVELOPER
            </div>
            <p style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", lineHeight: 1.85, maxWidth: 280, margin: 0 }}>
              Building clean, scalable web apps with Python & React. Open to freelance &amp; full-time opportunities.
            </p>
          </div>

          {/* Quick Links */}
          <div style={{ flex: "1 1 140px" }}>
            <div style={{ fontSize: 11, letterSpacing: 4, color: "#cc0000", fontWeight: 700, marginBottom: 20, textTransform: "uppercase" }}>
              Quick Links
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              {NAV_LINKS.map(link => (
                <a key={link} href={`#${link.toLowerCase()}`}
                  style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", textDecoration: "none", letterSpacing: 1.5, transition: "color 0.2s, padding-left 0.2s", display: "inline-block" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#cc0000"; e.currentTarget.style.paddingLeft = "8px"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; e.currentTarget.style.paddingLeft = "0"; }}
                >
                  → {link}
                </a>
              ))}
            </div>
          </div>

          {/* Social + Open to Work */}
          <div style={{ flex: "1 1 220px" }}>
            <div style={{ fontSize: 11, letterSpacing: 4, color: "#cc0000", fontWeight: 700, marginBottom: 20, textTransform: "uppercase" }}>
              Find Me On
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 28 }}>
              {SOCIALS.map(s => <SocialIcon key={s.name} social={s} />)}
            </div>
            {/* Open to work badge */}
            <div style={{
              background: "rgba(204,0,0,0.08)", border: "1px solid rgba(204,0,0,0.25)",
              borderRadius: 10, padding: "14px 18px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} />
                <span style={{ fontSize: 11, color: "#22c55e", fontWeight: 700, letterSpacing: 2 }}>OPEN TO WORK</span>
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", lineHeight: 1.7 }}>
                Available for freelance projects &amp; full-time roles.
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{
          height: 1, background: "linear-gradient(90deg,transparent,rgba(204,0,0,0.35),transparent)",
          marginBottom: 24,
        }} />

        {/* Bottom bar */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)", letterSpacing: 1.5 }}>
            © {year} <span style={{ color: "#cc0000", fontWeight: 700 }}>Bradlee Alex</span> · All Rights Reserved
          </span>

        </div>
      </div>
    </footer>
  );
}
