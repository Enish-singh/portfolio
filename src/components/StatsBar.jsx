import useInView from "../hooks/useInView";

const STATS = [
  { label: "Projects Built", value: "3+" },
  { label: "Certifications", value: "2" },
  { label: "IIT Bombay Score", value: "82%" },
  { label: "Tech Skills", value: "15+" },
];

const StatsBar = () => {
  const [ref, vis] = useInView();

  return (
    <div
      ref={ref}
      style={{
        padding: "3rem 2rem",
        maxWidth: 1000,
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "1.5rem",
      }}
    >
      {STATS.map((s, i) => (
        <div
          key={s.label}
          style={{
            textAlign: "center",
            padding: "2rem 1rem",
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 16,
            opacity: vis ? 1 : 0,
            transform: vis ? "translateY(0)" : "translateY(30px)",
            transition: `all 0.6s ${i * 0.1}s ease`,
          }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.5rem)",
              fontWeight: 700,
              color: "#a78bfa",
              lineHeight: 1,
            }}
          >
            {s.value}
          </div>
          <div
            style={{
              color: "#64748b",
              fontSize: 14,
              marginTop: 8,
              fontFamily: "'Space Grotesk', sans-serif",
            }}
          >
            {s.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
