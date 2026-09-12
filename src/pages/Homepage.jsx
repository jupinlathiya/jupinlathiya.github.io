import { useContext } from "react";
import { AppContext } from "../App.jsx";

import Navbar from "../components/layout/Navbar.jsx";
import ThreeBackground from "../components/layout/ThreeBackground.jsx";
import Footer from "../components/layout/Footer.jsx";

import Hero from "../components/sections/Hero.jsx";
import About from "../components/sections/About.jsx";
import ExperienceSection from "../components/sections/ExperienceSection.jsx";
import ProjectsSection from "../components/sections/ProjectsSection.jsx";
import SkillsSection from "../components/sections/SkillsSection.jsx";
import AchievementsSection from "../components/sections/AchievementsSection.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";

import AIAssistantModal from "../components/ui/AIAssistantModal.jsx";

function Homepage() {
  const { theme, switchTheme } = useContext(AppContext);

  return (
    <div className="relative min-h-screen bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-cyan-500/20 selection:text-cyan-400">
      {/* Three.js Interactive Particle & Constellation Canvas */}
      <ThreeBackground theme={theme} />

      {/* Sticky Top Glass Navbar */}
      <Navbar switchTheme={switchTheme} theme={theme} />

      {/* Main Page Content Container */}
      <main className="relative z-10 space-y-8">
        <Hero />
        <About />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* AI Bot Recruiter Widget */}
      <AIAssistantModal />
    </div>
  );
}

export default Homepage;