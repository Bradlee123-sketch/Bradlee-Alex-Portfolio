import { useState, useEffect } from "react";
import "./styles/global.css";
import { NAV_ITEMS } from "./data/index.js";
import Navbar    from "./components/Navbar.jsx";
import Hero      from "./components/Hero.jsx";
import About     from "./components/About.jsx";
import Education from "./components/Education.jsx";
import Skills    from "./components/Skills.jsx";
import Projects  from "./components/Projects.jsx";
import Contact   from "./components/Contact.jsx";
import Footer    from "./components/Footer.jsx";

export default function App() {
  const [active, setActive] = useState("home");
  const [mouse,  setMouse]  = useState({ x: -100, y: -100 });

  // Custom cursor
  useEffect(() => {
    const fn = e => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", fn);
    return () => window.removeEventListener("mousemove", fn);
  }, []);

  // Active section tracking
  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }),
      { threshold: 0.4 }
    );
    NAV_ITEMS.forEach(n => {
      const el = document.getElementById(n.toLowerCase());
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ fontFamily: "'Bebas Neue', cursive", background: "#f7f0e8", minHeight: "100vh", overflowX: "hidden", cursor: "crosshair" }}>
      {/* Custom red cursor ring */}
      <div style={{
        position: "fixed",
        left: mouse.x - 10,
        top:  mouse.y - 10,
        width: 20, height: 20,
        borderRadius: "50%",
        border: "2px solid #cc0000",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "all 0.08s ease",
        opacity: 0.7,
        boxShadow: "0 0 10px #cc000066",
      }} />

      <Navbar    active={active} />
      <Hero      />
      <About     />
      <Education />
      <Skills    />
      <Projects  />
      <Contact   />
      <Footer    />
    </div>
  );
}
