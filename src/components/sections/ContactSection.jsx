import { useContext, useState } from "react";
import { AppContext } from "../../App.jsx";
import user_info from "../../data/user_info.js";
import Reveal from "../ui/Reveal.jsx";
import ThreeContactRelay from "../ui/ThreeContactRelay.jsx";
import {
  FiMail,
  FiPhone,
  FiLinkedin,
  FiGithub,
  FiCopy,
  FiCheck,
  FiSend,
  FiArrowUpRight,
} from "react-icons/fi";

function ContactSection() {
  const { theme } = useContext(AppContext);
  const [copiedField, setCopiedField] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(formData.subject);
    const body = encodeURIComponent(
      `${formData.message}\n\n— ${formData.name}\n${formData.email}`
    );
    window.location.href = `mailto:${user_info.main.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const fieldClass =
    "w-full px-3.5 py-2.5 rounded-lg bg-slate-50 dark:bg-[#0b0e14]/70 border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 transition-colors";

  return (
    <section
      id="contact"
      className="py-16 md:py-24 border-t border-slate-200/80 dark:border-slate-800/70"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center mb-10 md:mb-12">
          <Reveal className="lg:col-span-7 space-y-4">
            <p className="section-label">06 / Contact</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-slate-950 dark:text-white tracking-tight">
              Let&apos;s connect
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl">
              Open to SDE I, Backend Microservices, and Full-Stack Engineering opportunities. Reach out directly or send a message below.
            </p>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {user_info.main.availability}
              </span>
              <span className="tech-tag">{user_info.main.location}</span>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 relative" delay={100}>
            <div className="relative flex flex-col items-center">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg pro-card shadow-sm absolute top-0 right-0 z-20 animate-float-slow">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[11px] font-medium text-slate-700 dark:text-slate-200">
                  You &lt;-&gt; Jupin · Fast Reply
                </span>
              </div>

              <ThreeContactRelay theme={theme} />
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <Reveal className="lg:col-span-5 space-y-3" delay={60}>
            {/* Email Card */}
            <div className="p-4 sm:p-5 rounded-xl pro-card pro-card-interactive flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <FiMail className="text-base" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Email
                  </div>
                  <a
                    href={`mailto:${user_info.main.email}`}
                    className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors break-all"
                  >
                    {user_info.main.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(user_info.main.email, "email")}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                title="Copy Email"
                aria-label="Copy Email"
              >
                {copiedField === "email" ? (
                  <FiCheck className="text-emerald-500" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-4 sm:p-5 rounded-xl pro-card pro-card-interactive flex items-center justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <FiPhone className="text-base" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    Phone
                  </div>
                  <a
                    href={`tel:${user_info.main.phone}`}
                    className="text-sm font-medium text-slate-900 dark:text-slate-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                  >
                    {user_info.main.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(user_info.main.phone, "phone")}
                className="p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
                title="Copy Phone"
                aria-label="Copy Phone"
              >
                {copiedField === "phone" ? (
                  <FiCheck className="text-emerald-500" />
                ) : (
                  <FiCopy />
                )}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={user_info.main.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-4 sm:p-5 rounded-xl pro-card pro-card-interactive flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
                  <FiLinkedin className="text-base" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    LinkedIn
                  </div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    linkedin.com/in/jupin-lathiya
                  </div>
                </div>
              </div>
              <FiArrowUpRight className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all" />
            </a>

            {/* GitHub Card */}
            <a
              href={user_info.main.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 sm:p-5 rounded-xl pro-card pro-card-interactive flex items-center justify-between gap-3 group"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-center text-slate-800 dark:text-slate-200 shrink-0">
                  <FiGithub className="text-base" />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                    GitHub
                  </div>
                  <div className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                    github.com/jupinlathiya
                  </div>
                </div>
              </div>
              <FiArrowUpRight className="text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0 transition-all" />
            </a>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={140}>
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-2xl pro-card space-y-4"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <h3 className="font-display text-base font-bold text-slate-950 dark:text-white">
                  Send a direct message
                </h3>
                <span className="font-mono text-[11px] text-slate-400 dark:text-slate-500">
                  Opens default mail client
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Morgan"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="Role Opportunity / Engineering Collaboration"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Share details about your team, role, or project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="btn-solid w-full py-2.5 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
              >
                <FiSend className="text-sm" />
                <span>{submitted ? "Mail client opened" : "Compose email"}</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
