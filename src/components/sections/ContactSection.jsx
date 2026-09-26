import { useState } from "react";
import user_info from "../../data/user_info.js";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiCopy, FiCheck, FiSend } from "react-icons/fi";

function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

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
  };

  const fieldClass =
    "w-full px-4 py-3 rounded-2xl bg-white/70 dark:bg-white/5 border border-white/70 dark:border-white/10 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-400 backdrop-blur-xl";

  return (
    <section id="contact" className="py-14 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 md:mb-14 space-y-2 md:space-y-3">
          <p className="section-kicker">Contact</p>
          <h2 className="font-display text-[1.75rem] sm:text-5xl font-semibold text-slate-900 dark:text-white tracking-tight">
            Get in touch
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Open for SDE I, Full-Stack, and Microservices Engineering opportunities. Drop a line or connect directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-3 sm:space-y-4">
            <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl surface-card flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 sm:p-3 rounded-2xl bg-cyan-500/10 text-cyan-400 shrink-0">
                  <FiMail className="text-lg" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                  <a
                    href={`mailto:${user_info.main.email}`}
                    className="text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-500 transition-colors break-all"
                  >
                    {user_info.main.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(user_info.main.email, "email")}
                className="p-2 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                title="Copy Email"
              >
                {copiedField === "email" ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
              </button>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl surface-card flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 sm:p-3 rounded-2xl bg-violet-500/10 text-violet-400 shrink-0">
                  <FiPhone className="text-lg" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Phone</div>
                  <a
                    href={`tel:${user_info.main.phone}`}
                    className="text-sm font-medium text-slate-900 dark:text-white hover:text-cyan-500 transition-colors"
                  >
                    {user_info.main.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(user_info.main.phone, "phone")}
                className="p-2 rounded-xl text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
                title="Copy Phone"
              >
                {copiedField === "phone" ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
              </button>
            </div>

            <a
              href={user_info.main.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl surface-card flex items-center gap-3"
            >
              <div className="p-2.5 sm:p-3 rounded-2xl bg-blue-500/10 text-blue-400 shrink-0">
                <FiLinkedin className="text-lg" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-500 dark:text-slate-400">LinkedIn</div>
                <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  linkedin.com/in/jupin-lathiya/
                </div>
              </div>
            </a>

            <a
              href={user_info.main.github}
              target="_blank"
              rel="noreferrer"
              className="p-4 sm:p-5 rounded-2xl sm:rounded-3xl surface-card flex items-center gap-3"
            >
              <div className="p-2.5 sm:p-3 rounded-2xl bg-slate-500/10 text-slate-300 shrink-0">
                <FiGithub className="text-lg" />
              </div>
              <div className="min-w-0">
                <div className="text-xs text-slate-500 dark:text-slate-400">GitHub</div>
                <div className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  github.com/jupinlathiya
                </div>
              </div>
            </a>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl surface-card space-y-4"
            >
              <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2">
                Send a message
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Your name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={fieldClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                    Your email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={fieldClass}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="Opportunity / Collaboration Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={fieldClass}
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-600 dark:text-slate-400 mb-1.5">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <button
                type="submit"
                className="btn-primary w-full py-3 rounded-full text-sm font-semibold flex items-center justify-center gap-2"
              >
                <FiSend className="text-sm" />
                <span>Open email</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
