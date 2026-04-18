import { useState } from "react";
import useInView from "../hooks/useInView";

const ProjectCard = ({ project, index }) => {
  const [ref, vis] = useInView(0.1);
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered
          ? "rgba(255,255,255,0.04)"
          : "rgba(255,255,255,0.02)",
        border: `1px solid ${
          hovered ? project.color + "55" : "rgba(255,255,255,0.07)"
        }`,
        borderRadius: 24,
        padding: "2rem",
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(50px)",
        transition: `all 0.6s ${index * 0.1}s ease`,
        cursor: "pointer",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow blob */}
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          width: 200,
          height: 200,
          background: project.color + "0a",
          borderRadius: "50%",
          transform: "translate(30%,-30%)",
          pointerEvents: "none",
          transition: "opacity 0.4s",
          opacity: hovered ? 1 : 0.3,
        }}
      />

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "1rem",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 14,
            background: project.color + "22",
            border: `1px solid ${project.color}44`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span style={{ color: project.color, fontSize: 20 }}>◈</span>
        </div>
        <a
          href={project.link}
          style={{
            color: "#64748b",
            fontSize: 22,
            textDecoration: "none",
            transition: "all 0.2s",
            display: "inline-block",
            transform: hovered ? "translate(3px,-3px)" : "",
          }}
          onMouseEnter={(e) => (e.target.style.color = "#f1f5f9")}
          onMouseLeave={(e) => (e.target.style.color = "#64748b")}
        >
          ↗
        </a>
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "1.35rem",
          fontWeight: 700,
          color: "#f1f5f9",
          margin: "0 0 0.75rem",
        }}
      >
        {project.title}
      </h3>

      {/* Desc */}
      <p
        style={{
          color: "#64748b",
          fontSize: 14,
          lineHeight: 1.7,
          margin: "0 0 1.5rem",
          fontFamily: "'Space Grotesk', sans-serif",
        }}
      >
        {project.desc}
      </p>

      {/* Tech tags */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {project.tech.map((t) => (
          <span
            key={t}
            style={{
              color: project.color,
              background: project.color + "18",
              border: `1px solid ${project.color}33`,
              padding: "4px 12px",
              borderRadius: 100,
              fontSize: 12,
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 500,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;
