import Cursor from "./components/Cursor";
import GridBg from "./components/GridBg";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsBar from "./components/StatsBar";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import CertificationsSection from "./components/CertificationsSection";
import ContactSection from "./components/ContactSection";

function App() {
  return (
    <>
      <Cursor />
      <GridBg />
      <Navbar />
      <main style={{ position: "relative", zIndex: 1 }}>
        <HeroSection />
        <StatsBar />
        <SkillsSection />
        <ProjectsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <footer
        style={{
          textAlign: "center",
          padding: "2rem",
          color: "#334155",
          fontSize: 13,
          fontFamily: "'Space Grotesk', sans-serif",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          position: "relative",
          zIndex: 1,
        }}
      >
        Designed & Built by Nisha Singh · 2025
      </footer>
    </>
  );
}

export default App;
