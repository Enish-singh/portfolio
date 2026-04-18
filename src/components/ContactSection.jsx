import { useState } from "react";
import useInView from "../hooks/useInView";

const ContactSection = () => {
  const [ref, vis] = useInView();
  const [copied, setCopied] = useState(false);

  const copy = () => {
    navigator.clipboard.writeText("nsingh01012002@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      style={{
        padding: "6rem 2rem 8rem",
        maxWidth: 700,
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <div
        ref={ref}
        style={{
          opacity: vis ? 1 : 0,
          transform: vis ? "translateY(0)" : "translateY(30px)",
          transition: "all 0.7s ease",
        }}
      >
        <span
          style={{
            color: "#a78bfa",
            fontSize: 13,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Get In Touch
        </span>

        <h2
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            fontWeight: 700,
            color: "#f1f5f9",
            margin: "1rem 0 1.5rem",
            lineHeight: 1.1,
          }}
        >
          Let's Build Something{" "}
          <span style={{ color: "#a78bfa" }}>Together</span>
        </h2>

        <p
          style={{
            color: "#64748b",
            fontSize: 18,
            lineHeight: 1.7,
            marginBottom: "3rem",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          Open to internships, full-time roles & exciting collaborations.
          Let's connect and build something great!
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            gap: "1rem",
            justifyContent: "center",
            flexWrap: "wrap",
            marginBottom: "3rem",
          }}
        >
          <button
            onClick={copy}
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a78bfa)",
              color: "#fff",
              padding: "16px 36px",
              borderRadius: 100,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 16,
              border: "none",
              cursor: "pointer",
              transition: "all 0.2s",
              boxShadow: "0 0 30px rgba(124,58,237,0.4)",
            }}
          >
            {copied ? "✓ Copied!" : "📋 Copy Email"}
          </button>

          <a
            href="https://github.com/Enish-singh"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "transparent",
              color: "#a78bfa",
              padding: "16px 36px",
              borderRadius: 100,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 16,
              textDecoration: "none",
              border: "1px solid rgba(167,139,250,0.35)",
              transition: "all 0.2s",
              display: "inline-block",
            }}
            onMouseEnter={(e) =>
              (e.target.style.background = "rgba(167,139,250,0.1)")
            }
            onMouseLeave={(e) => (e.target.style.background = "transparent")}
          >
            GitHub →
          </a>
        </div>

        {/* Contact details */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "2rem",
            flexWrap: "wrap",
            marginBottom: "1.5rem",
          }}
        >
          <span
            style={{
              color: "#475569",
              fontSize: 14,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            📞 8974512156
          </span>
          <a
            href="https://www.linkedin.com/in/nisha-singh-10520b358"
            target="_blank"
            rel="noreferrer"
            style={{
              color: "#475569",
              fontSize: 14,
              fontFamily: "'Space Grotesk', sans-serif",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#a78bfa")}
            onMouseLeave={(e) => (e.target.style.color = "#475569")}
          >
            LinkedIn →
          </a>
          <a
            href="mailto:nsingh01012002@gmail.com"
            style={{
              color: "#475569",
              fontSize: 14,
              fontFamily: "'Space Grotesk', sans-serif",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#a78bfa")}
            onMouseLeave={(e) => (e.target.style.color = "#475569")}
          >
            Gmail →
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
