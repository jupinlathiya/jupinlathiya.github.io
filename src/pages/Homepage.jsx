import { useContext } from "react";
import { AppContext } from "../App.jsx";

import Navbar from "../components/layout/Navbar.jsx";
import ThreeBackground from "../components/layout/ThreeBackground.jsx";
import Footer from "../components/layout/Footer.jsx";

import Hero from "../components/sections/Hero.jsx";
import TechMarquee from "../components/ui/TechMarquee.jsx";
import About from "../components/sections/About.jsx";
import ExperienceSection from "../components/sections/ExperienceSection.jsx";
import ProjectsSection from "../components/sections/ProjectsSection.jsx";
import SkillsSection from "../components/sections/SkillsSection.jsx";
import AchievementsSection from "../components/sections/AchievementsSection.jsx";
import ContactSection from "../components/sections/ContactSection.jsx";

function Homepage() {
  const { theme, switchTheme } = useContext(AppContext);

  return (
    <div className="relative min-h-screen bg-[#fafafa] dark:bg-[#09090b] text-zinc-900 dark:text-zinc-100 transition-colors duration-200 font-sans selection:bg-blue-500/20 selection:text-blue-700 dark:selection:text-blue-300">
      {/* Subtle architectural dot grid masked near edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_40%,transparent_100%)]"
      />
      {/* Faint top ambient spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-[420px] z-0 bg-gradient-to-b from-blue-500/[0.05] via-transparent to-transparent dark:from-blue-500/[0.08] animate-ambient-breath"
      />
      <ThreeBackground theme={theme} />

      <Navbar switchTheme={switchTheme} theme={theme} />

      <main className="relative z-10">
        <Hero theme={theme} />
        <TechMarquee />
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
