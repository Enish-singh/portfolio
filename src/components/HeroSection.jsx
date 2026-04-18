import { useState, useEffect } from "react";

const ROLES = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "React.js Developer",
  "MCA Student",
];

const HeroSection = () => {
  const [typed, setTyped] = useState("");

  useEffect(() => {
    let i = 0,
      dir = 1,
      roleIdx = 0,
      timer;

    const tick = () => {
      const word = ROLES[roleIdx];
      if (dir === 1) {
        i++;
        setTyped(word.slice(0, i));
        if (i === word.length) {
          dir = -1;
          timer = setTimeout(tick, 1400);
          return;
        }
      } else {
        i--;
        setTyped(word.slice(0, i));
        if (i === 0) {
          dir = 1;
          roleIdx = (roleIdx + 1) % ROLES.length;
        }
      }
      timer = setTimeout(tick, dir === 1 ? 65 : 35);
    };

    timer = setTimeout(tick, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="about"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        overflow: "hidden",
        padding: "0 2rem",
      }}
    >
      {/* Glow blobs */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124,58,237,0.18) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", top: "20%", left: "10%", width: 300, height: 300, background: "rgba(124,58,237,0.06)", borderRadius: "50%", filter: "blur(60px)" }} />
      <div style={{ position: "absolute", bottom: "20%", right: "10%", width: 250, height: 250, background: "rgba(8,145,178,0.06)", borderRadius: "50%", filter: "blur(50px)" }} />

      <div style={{ textAlign: "center", position: "relative", zIndex: 1, maxWidth: 800 }}>

        {/* Badge */}
        <div style={{ display: "inline-block", background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)", borderRadius: 100, padding: "6px 18px", marginBottom: 32, animation: "fadeUp 0.6s ease both" }}>
          <span style={{ color: "#a78bfa", fontSize: 13, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 500, letterSpacing: "0.1em" }}>
            👋 Open to Opportunities
          </span>
        </div>

        {/* Name */}
        <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(2.8rem, 7vw, 5.5rem)", fontWeight: 700, color: "#f1f5f9", lineHeight: 1.1, margin: "0 0 1rem", animation: "fadeUp 0.7s 0.1s ease both" }}>
          Hi, I'm <span style={{ color: "#a78bfa" }}>Nisha Singh</span>
        </h1>

        {/* Typewriter */}
        <div style={{ height: 64, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "1.5rem", animation: "fadeUp 0.7s 0.2s ease both" }}>
          <h2 style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: "clamp(1.4rem, 3.5vw, 2.2rem)", fontWeight: 400, color: "#64748b", margin: 0 }}>
            {typed}
            <span style={{ borderRight: "2px solid #a78bfa", marginLeft: 2, animation: "blink 0.9s infinite" }}>&nbsp;</span>
          </h2>
        </div>

        {/* Bio */}
        <p style={{ color: "#64748b", fontSize: 18, lineHeight: 1.7, maxWidth: 600, margin: "0 auto 3rem", fontFamily: "'Space Grotesk', sans-serif", animation: "fadeUp 0.7s 0.3s ease both" }}>
          MCA student passionate about full-stack web development & scalable software solutions.
          Skilled in python, Node.js, MySQL & MongoDB. Certified in Java & Python by IIT Bombay.
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap", animation: "fadeUp 0.7s 0.4s ease both" }}>
          <a
            href="#projects"
            style={{ background: "linear-gradient(135deg, #7c3aed, #a78bfa)", color: "#fff", padding: "14px 32px", borderRadius: 100, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15, textDecoration: "none", transition: "transform 0.2s, box-shadow 0.2s", boxShadow: "0 0 24px rgba(124,58,237,0.35)", display: "inline-block" }}
            onMouseEnter={(e) => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 8px 32px rgba(124,58,237,0.5)"; }}
            onMouseLeave={(e) => { e.target.style.transform = ""; e.target.style.boxShadow = "0 0 24px rgba(124,58,237,0.35)"; }}
          >
            View Projects →
          </a>
          <a
            href="https://github.com/Enish-singh"
            target="_blank"
            rel="noreferrer"
            style={{ background: "transparent", color: "#a78bfa", padding: "14px 32px", borderRadius: 100, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 15, textDecoration: "none", border: "1px solid rgba(167,139,250,0.35)", transition: "all 0.2s", display: "inline-block" }}
            onMouseEnter={(e) => { e.target.style.background = "rgba(167,139,250,0.1)"; e.target.style.borderColor = "#a78bfa"; }}
            onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(167,139,250,0.35)"; }}
          >
            GitHub →
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
