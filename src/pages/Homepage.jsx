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

function Homepage() {
  const { theme, switchTheme } = useContext(AppContext);

  return (
    <div className="relative min-h-screen bg-[#f3f6fc] dark:bg-[#05060d] text-slate-900 dark:text-slate-100 transition-colors duration-300 font-sans selection:bg-cyan-400/20 selection:text-cyan-700 dark:selection:text-cyan-200">
      <div className="aurora-field">
        <div className="aurora-orb" />
      </div>
      <div className="noise-overlay" />
      <ThreeBackground theme={theme} />

      <Navbar switchTheme={switchTheme} theme={theme} />

      <main className="relative z-10">
        <Hero />
        <About />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default Homepage;
