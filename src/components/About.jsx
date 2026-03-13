import { WebSVG } from "./WebElements.jsx";

export default function About() {
  return (
    <section id="about" style={{
      minHeight: "80vh", display: "flex", alignItems: "center",
      background: "#0a0a1a", position: "relative", overflow: "hidden",
      padding: "100px 8vw",
    }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.05 }}>
        {[0, 1, 2, 3, 4, 5].map(i => (
          <div key={i} style={{ position: "absolute", left: `${i * 18}%`, top: 0, width: 1, height: "100%", background: "linear-gradient(to bottom,transparent,#cc0000,transparent)" }} />
        ))}
      </div>
      <WebSVG style={{ position: "absolute", left: -100, top: -100, width: 400, height: 400, opacity: 0.06 }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: 750, width: "100%" }}>
        <div style={{ fontSize: 11, letterSpacing: 6, color: "#cc0000", fontFamily: "'Barlow', sans-serif", marginBottom: 16, textTransform: "uppercase" }}>
          // ORIGIN STORY
        </div>
        <h2 style={{ fontSize: "clamp(42px,5vw,80px)", color: "#f7f0e8", lineHeight: 0.95, marginBottom: 32, fontFamily: "'Bebas Neue', cursive" }}>
          ABOUT<br /><span style={{ color: "#cc0000" }}>ME</span>
        </h2>
        <p style={{ fontFamily: "'Barlow', sans-serif", color: "#ddd", fontSize: 17, lineHeight: 1.9, marginBottom: 24, fontWeight: 300 }}>
          Like Peter Parker discovering his powers, I discovered my passion for code and never looked back. I build web applications that are fast, accessible, and visually stunning.
        </p>
        <p style={{ fontFamily: "'Barlow', sans-serif", color: "#bbb", fontSize: 16, lineHeight: 1.8, fontWeight: 300 }}>
          With <strong style={{ color: "#cc0000" }}>10 months</strong> of internship experience as a Python, Django & React developer, I have built stunning real-world projects — including intelligent applications powered by LLM models and cutting-edge machine learning pipelines.
        </p>
        <div style={{ display: "flex", gap: 40, marginTop: 48 }}>
          {[["3+", "Projects"], ["10mo", "Experience"], ["5+", "Tech Stack"]].map(([num, label]) => (
            <div key={label}>
              <div style={{ fontSize: 48, color: "#cc0000", lineHeight: 1, fontFamily: "'Bebas Neue', cursive" }}>{num}</div>
              <div style={{ fontFamily: "'Barlow', sans-serif", color: "#666", fontSize: 13, letterSpacing: 3, textTransform: "uppercase", marginTop: 4 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
