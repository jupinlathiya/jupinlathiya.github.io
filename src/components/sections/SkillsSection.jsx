import { useState } from "react";
import user_info from "../../data/user_info.js";
import { FiCode, FiCpu, FiLayout, FiDatabase, FiServer, FiCheckSquare, FiTool } from "react-icons/fi";

function SkillsSection() {
  const [activeTab, setActiveTab] = useState(0);

  const getCategoryIcon = (name) => {
    switch (name) {
      case "Core Development":
        return <FiCode className="text-cyan-500 text-lg" />;
      case "Frontend Engineering":
        return <FiLayout className="text-purple-400 text-lg" />;
      case "System Architecture":
        return <FiCpu className="text-indigo-400 text-lg" />;
      case "Data & Databases":
        return <FiDatabase className="text-amber-400 text-lg" />;
      case "DevOps & Engineering":
        return <FiServer className="text-emerald-400 text-lg" />;
      case "Testing & Quality":
        return <FiCheckSquare className="text-rose-400 text-lg" />;
      case "Project & Development Tools":
        return <FiTool className="text-blue-400 text-lg" />;
      default:
        return <FiCheckSquare className="text-cyan-400 text-lg" />;
    }
  };

  return (
    <section id="skills" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
            <span>// TECHNICAL CAPABILITIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Skillsets & Core Stack
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Categorized proficiency across languages, backend microservices, databases, DevOps, and modern frontend tools.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-10">
          {user_info.skillCategories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(idx)}
              className={`p-4 rounded-2xl flex flex-col items-start gap-2 text-left transition-all duration-300 ${
                activeTab === idx
                  ? "bg-gradient-to-tr from-cyan-500/10 via-blue-500/10 to-indigo-500/10 border-2 border-cyan-500 shadow-lg shadow-cyan-500/10"
                  : "glass-panel hover:border-cyan-500/40"
              }`}
            >
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                {getCategoryIcon(cat.name)}
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white">
                  {cat.name}
                </h3>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {cat.skills.length} skills
                </span>
              </div>
            </button>
          ))}
        </div>

        {/* Selected Category Skill List */}
        <div className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-500">
              {getCategoryIcon(user_info.skillCategories[activeTab].name)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                {user_info.skillCategories[activeTab].name}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                {user_info.skillCategories[activeTab].description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {user_info.skillCategories[activeTab].skills.map((skill, sIdx) => (
              <div
                key={sIdx}
                className="p-4 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/80 space-y-2"
              >
                <div className="flex justify-between items-center text-xs font-bold text-slate-800 dark:text-slate-200">
                  <span>{skill.name}</span>
                  <span className="font-mono text-cyan-600 dark:text-cyan-400">{skill.level}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 transition-all duration-500"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SkillsSection;
