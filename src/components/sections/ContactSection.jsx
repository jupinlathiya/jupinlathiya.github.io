import { useState } from "react";
import user_info from "../../data/user_info.js";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiCopy, FiCheck, FiSend } from "react-icons/fi";

function ContactSection() {
  const [copiedField, setCopiedField] = useState(null);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [formSent, setFormSent] = useState(false);

  const copyToClipboard = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSent(true);
    setTimeout(() => setFormSent(false), 4000);
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-mono font-medium">
            <span>// LET&apos;S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Get In Touch
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Open for SDE I, Full-Stack, and Microservices Engineering opportunities. Drop a line or connect directly!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Direct Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Email Card */}
            <div className="p-5 rounded-2xl glass-panel flex items-center justify-between gap-4 group hover:border-cyan-500/40 transition-all">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-500">
                  <FiMail className="text-xl" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">Direct Email</div>
                  <a
                    href={`mailto:${user_info.main.email}`}
                    className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-cyan-500 transition-colors"
                  >
                    {user_info.main.email}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(user_info.main.email, "email")}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Copy Email"
              >
                {copiedField === "email" ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
              </button>
            </div>

            {/* Phone Card */}
            <div className="p-5 rounded-2xl glass-panel flex items-center justify-between gap-4 group hover:border-cyan-500/40 transition-all">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                  <FiPhone className="text-xl" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">Phone Number</div>
                  <a
                    href={`tel:${user_info.main.phone}`}
                    className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white hover:text-cyan-500 transition-colors"
                  >
                    {user_info.main.phone}
                  </a>
                </div>
              </div>

              <button
                onClick={() => copyToClipboard(user_info.main.phone, "phone")}
                className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-cyan-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                title="Copy Phone"
              >
                {copiedField === "phone" ? <FiCheck className="text-emerald-500" /> : <FiCopy />}
              </button>
            </div>

            {/* LinkedIn Card */}
            <a
              href={user_info.main.linkedin}
              target="_blank"
              rel="noreferrer"
              className="p-5 rounded-2xl glass-panel flex items-center justify-between gap-4 group hover:border-cyan-500/40 transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                  <FiLinkedin className="text-xl" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">LinkedIn Profile</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                    linkedin.com/in/jupin-lathiya/
                  </div>
                </div>
              </div>
            </a>

            {/* GitHub Card */}
            <a
              href={user_info.main.github}
              target="_blank"
              rel="noreferrer"
              className="p-5 rounded-2xl glass-panel flex items-center justify-between gap-4 group hover:border-cyan-500/40 transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-slate-500/10 text-slate-700 dark:text-slate-300">
                  <FiGithub className="text-xl" />
                </div>
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-mono">GitHub Profile</div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-500 transition-colors">
                    github.com/jupinlathiya
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-6 sm:p-8 rounded-3xl glass-panel border border-slate-200/80 dark:border-slate-800 space-y-4"
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Send a Message
              </h3>

              {formSent && (
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-2">
                  <FiCheck className="text-base" />
                  <span>Thank you! Your message has been prepared for dispatch.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="Opportunity / Collaboration Inquiry"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-1 focus:ring-cyan-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-xs shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 transition-all"
              >
                <FiSend className="text-sm" />
                <span>Send Message</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
