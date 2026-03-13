import { useState } from "react";
import emailjs from "@emailjs/browser";
import { WebCorner, WebSVG } from "./WebElements.jsx";

const SERVICE_ID  = "service_r5v0lsj";
const TEMPLATE_ID = "template_zi7enqu";
const PUBLIC_KEY  = "UPKMdC3V8RBiU64gL";

export default function Contact() {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle");

  const change = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const submit = () => {
    if (!form.name || !form.email || !form.message) { setStatus("empty"); return; }
    setStatus("sending");

    emailjs.send(
      SERVICE_ID,
      TEMPLATE_ID,
      {
        from_name:  form.name,
        from_email: form.email,
        message:    form.message,
      },
      PUBLIC_KEY
    )
    .then(() => {
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    })
    .catch(() => {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    });
  };

  const inp = {
    background: "transparent", border: "none",
    borderBottom: "2px solid #cc000033",
    padding: "16px 0", fontSize: 16, letterSpacing: 3,
    fontFamily: "'Bebas Neue', cursive", color: "#0a0a1a",
    outline: "none", transition: "border-color 0.3s",
    textTransform: "uppercase", width: "100%",
  };

  const STATUS_COLOR = { empty: "#ff8800", sending: "#cc0000", success: "#22bb55", error: "#cc0000" };
  const STATUS_TEXT  = {
    empty:   "⚠️ Please fill in all fields.",
    sending: "⏳ Sending your message...",
    success: "✅ Message sent! I'll get back to you soon.",
    error:   "❌ Something went wrong. Please try again.",
  };

  return (
    <section id="contact" style={{ padding: "120px 8vw", background: "#f7f0e8", position: "relative", overflow: "hidden", textAlign: "center" }}>
      <WebCorner pos="topLeft" />
      <WebCorner pos="topRight" />
      <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)", width: 600, height: 600, opacity: 0.07, animation: "spinWeb 40s linear infinite" }}>
        <WebSVG style={{ width: "100%", height: "100%" }} />
      </div>

      <div style={{ position: "relative", zIndex: 10, maxWidth: 700, margin: "0 auto" }}>
        <div style={{ fontSize: 11, letterSpacing: 6, color: "#cc0000", fontFamily: "'Barlow', sans-serif", marginBottom: 16 }}>// SIGNAL THE HERO</div>
        <h2 style={{ fontSize: "clamp(48px,7vw,110px)", color: "#0a0a1a", lineHeight: 0.9, marginBottom: 32, fontFamily: "'Bebas Neue', cursive" }}>
          LET'S <span style={{ color: "#cc0000" }}>CONNECT</span>
        </h2>
        <p style={{ fontFamily: "'Barlow', sans-serif", color: "#666", fontSize: 18, lineHeight: 1.8, maxWidth: 500, margin: "0 auto 56px", fontWeight: 300 }}>
          Have a project in mind? Drop a message — I'll get back to you as soon as possible.
        </p>

        <div className="contact-form" style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 480, margin: "0 auto 32px" }}>
          {["name", "email"].map(field => (
            <input key={field} name={field} type={field === "email" ? "email" : "text"}
              placeholder={`YOUR ${field.toUpperCase()}`}
              value={form[field]} onChange={change} style={inp}
              onFocus={e => e.target.style.borderColor = "#cc0000"}
              onBlur={e => e.target.style.borderColor = "#cc000033"}
            />
          ))}
          <textarea name="message" placeholder="YOUR MESSAGE" rows={5}
            value={form.message} onChange={change}
            style={{ ...inp, fontFamily: "'Barlow', sans-serif", fontWeight: 400, letterSpacing: 2, resize: "none", textTransform: "none" }}
            onFocus={e => e.target.style.borderColor = "#cc0000"}
            onBlur={e => e.target.style.borderColor = "#cc000033"}
          />
        </div>

        {status !== "idle" && (
          <div style={{
            fontFamily: "'Barlow', sans-serif", fontSize: 15, fontWeight: 600,
            color: STATUS_COLOR[status], marginBottom: 24, letterSpacing: 1,
            padding: "12px 24px",
            background: `${STATUS_COLOR[status]}11`,
            border: `1px solid ${STATUS_COLOR[status]}33`,
            maxWidth: 480, margin: "0 auto 24px",
          }}>
            {STATUS_TEXT[status]}
          </div>
        )}

        <button className="cta-btn" onClick={submit} disabled={status === "sending"}
          style={{
            background: status === "sending" ? "#8b0000" : "#cc0000",
            color: "#fff", border: "none",
            cursor: status === "sending" ? "not-allowed" : "pointer",
            padding: "20px 60px", fontSize: 20, letterSpacing: 4,
            fontFamily: "'Bebas Neue', cursive",
            boxShadow: "6px 6px 0 #8b0000",
            opacity: status === "sending" ? 0.75 : 1,
            transition: "all 0.2s",
          }}
        >
          <span>{status === "sending" ? "⏳ SENDING..." : "SEND MESSAGE"}</span>
        </button>
      </div>
    </section>
  );
}
