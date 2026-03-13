import { PROJECTS } from "../data/index.js";

export default function Projects() {
  return (
    <section id="projects" style={{
      padding: "100px 8vw",
      background: "linear-gradient(180deg,#0a0a1a 0%,#1a0005 100%)",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.04, backgroundImage: "radial-gradient(circle,#cc0000 1px,transparent 1px)", backgroundSize: "40px 40px" }} />

      <div style={{ position: "relative", zIndex: 10 }}>
        <div style={{ textAlign: "center", marginBottom: 72 }}>
          <div style={{ fontSize: 11, letterSpacing: 6, color: "#cc0000", fontFamily: "'Barlow', sans-serif", marginBottom: 12 }}>// WEB OF WORK</div>
          <h2 style={{ fontSize: "clamp(42px,6vw,90px)", color: "#f7f0e8", lineHeight: 0.95, fontFamily: "'Bebas Neue', cursive" }}>
            MY <span style={{ color: "#cc0000" }}>PROJECTS</span>
          </h2>
        </div>

        <div className="project-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))", gap: 28 }}>
          {PROJECTS.map((p, i) => (
            <div key={p.title} className="project-card"
              style={{ background: "rgba(247,240,232,0.04)", padding: 36, position: "relative", overflow: "hidden", animation: `fadeUp 0.7s ease ${i * 0.15}s both`, cursor: "pointer", backdropFilter: "blur(10px)" }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, width: 4, height: "100%", background: p.color }} />
              <div style={{ position: "absolute", top: -30, right: -30, fontSize: 100, opacity: 0.05 }}>{p.icon}</div>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{p.icon}</div>
              <h3 style={{ fontSize: 28, color: "#f7f0e8", marginBottom: 12, letterSpacing: 1, fontFamily: "'Bebas Neue', cursive" }}>{p.title}</h3>
              <p style={{ fontFamily: "'Barlow', sans-serif", color: "#888", fontSize: 15, lineHeight: 1.7, marginBottom: 24, fontWeight: 300 }}>{p.desc}</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{ fontFamily: "'Barlow', sans-serif", fontSize: 11, letterSpacing: 2, color: p.color, border: `1px solid ${p.color}44`, padding: "4px 12px", fontWeight: 600, textTransform: "uppercase" }}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
