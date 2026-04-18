import useInView from "../hooks/useInView";

const CERTS = [
  {
    title: "Java Training",
    issuer: "IIT Bombay (Spoken Tutorial)",
    date: "May 29, 2025",
    score: "82.5%",
    color: "#7c3aed",
  },
  {
    title: "Python 3.4.3 Training",
    issuer: "IIT Bombay (Spoken Tutorial)",
    date: "December 12, 2025",
    score: "80%",
    color: "#0891b2",
  },
];

const CertificationsSection = () => {
  const [ref, vis] = useInView();

  return (
    <section style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto" }}>
      <div ref={ref}>
        {/* Heading */}
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
            marginBottom: "3rem",
            textAlign: "center",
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
            Credentials
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              color: "#f1f5f9",
              margin: "0.75rem 0 0",
            }}
          >
            Certifications
          </h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "1.5rem",
            maxWidth: 800,
            margin: "0 auto",
          }}
        >
          {CERTS.map((cert, i) => (
            <div
              key={cert.title}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: `1px solid ${cert.color}33`,
                borderRadius: 20,
                padding: "2rem",
                opacity: vis ? 1 : 0,
                transform: vis ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.6s ${i * 0.15}s ease`,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Glow */}
              <div
                style={{
                  position: "absolute",
                  top: -40,
                  right: -40,
                  width: 120,
                  height: 120,
                  background: cert.color + "15",
                  borderRadius: "50%",
                  pointerEvents: "none",
                }}
              />

              {/* Badge */}
              <div
                style={{
                  display: "inline-block",
                  background: cert.color + "22",
                  border: `1px solid ${cert.color}44`,
                  borderRadius: 100,
                  padding: "4px 14px",
                  marginBottom: "1rem",
                }}
              >
                <span
                  style={{
                    color: cert.color,
                    fontSize: 12,
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                  }}
                >
                  Score: {cert.score}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#f1f5f9",
                  margin: "0 0 0.5rem",
                }}
              >
                {cert.title}
              </h3>
              <p
                style={{
                  color: "#64748b",
                  fontSize: 13,
                  fontFamily: "'Space Grotesk', sans-serif",
                  margin: "0 0 0.25rem",
                }}
              >
                {cert.issuer}
              </p>
              <p
                style={{
                  color: "#475569",
                  fontSize: 12,
                  fontFamily: "'Space Grotesk', sans-serif",
                  margin: 0,
                }}
              >
                {cert.date}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
