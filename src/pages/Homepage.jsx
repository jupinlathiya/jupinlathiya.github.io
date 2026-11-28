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
    <div className="relative min-h-screen bg-[#f1f5f9] dark:bg-[#0b0e14] text-slate-900 dark:text-slate-100 transition-colors duration-200 font-sans selection:bg-blue-500/20 selection:text-blue-700 dark:selection:text-blue-300">
      {/* Subtle architectural dot grid masked near edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-engineering-grid [mask-image:radial-gradient(ellipse_80%_65%_at_50%_0%,#000_45%,transparent_100%)]"
      />
      {/* Balanced multi-zone ambient depth washes (inverted light/dark opacity) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[78vw] max-w-[1000px] h-[440px] rounded-full bg-blue-500/[0.08] dark:bg-blue-500/[0.11] blur-[110px] animate-ambient-breath" />
        <div className="absolute top-[42%] -left-24 w-[40vw] max-w-[520px] h-[420px] rounded-full bg-indigo-500/[0.06] dark:bg-indigo-500/[0.08] blur-[120px]" />
        <div className="absolute bottom-[-8%] -right-20 w-[38vw] max-w-[500px] h-[380px] rounded-full bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08] blur-[120px]" />
      </div>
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
