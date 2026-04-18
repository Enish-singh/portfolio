import useInView from "../hooks/useInView";
import SKILLS from "../data/skills";

const SkillsSection = () => {
  const [ref, vis] = useInView();

  return (
    <section
      id="skills"
      style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto" }}
    >
      <div ref={ref}>
        {/* Heading */}
        <div
          style={{
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s ease",
            marginBottom: "4rem",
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
            What I Work With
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
            Tech Stack
          </h2>
        </div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {SKILLS.map((group, gi) => (
            <div
              key={group.category}
              style={{
                background: "rgba(255,255,255,0.02)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20,
                padding: "2rem",
                opacity: vis ? 1 : 0,
                transform: vis ? "translateY(0)" : "translateY(40px)",
                transition: `all 0.6s ${gi * 0.12}s ease`,
              }}
            >
              <div
                style={{
                  color: "#a78bfa",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  fontFamily: "'Space Grotesk', sans-serif",
                  marginBottom: "1.25rem",
                }}
              >
                {group.category}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {group.items.map((item) => (
                  <span
                    key={item}
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.2)",
                      color: "#c4b5fd",
                      padding: "6px 14px",
                      borderRadius: 100,
                      fontSize: 13,
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 500,
                      cursor: "default",
                      transition: "all 0.2s",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(124,58,237,0.2)";
                      e.target.style.borderColor = "#a78bfa";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(124,58,237,0.1)";
                      e.target.style.borderColor = "rgba(124,58,237,0.2)";
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
