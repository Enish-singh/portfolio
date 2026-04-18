import useInView from "../hooks/useInView";
import ProjectCard from "./ProjectCard";
import PROJECTS from "../data/projects";

const ProjectsSection = () => {
  const [ref, vis] = useInView();

  return (
    <section
      id="projects"
      style={{ padding: "6rem 2rem", maxWidth: 1100, margin: "0 auto" }}
    >
      {/* Heading */}
      <div
        ref={ref}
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
          What I've Built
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
          Featured Projects
        </h2>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {PROJECTS.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
