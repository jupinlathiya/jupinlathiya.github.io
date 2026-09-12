import { useState, useRef, useEffect } from "react";
import user_info from "../../data/user_info.js";
import { FiCpu, FiX, FiSend, FiUser, FiZap } from "react-icons/fi";

function AIAssistantModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: user_info.aiBot.welcome,
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (userQueryText) => {
    const textToSend = userQueryText || inputValue;
    if (!textToSend.trim()) return;

    // Add user message
    const newMessages = [...messages, { sender: "user", text: textToSend }];
    setMessages(newMessages);
    setInputValue("");
    setIsTyping(true);

    // Dynamic AI response generation using user_info structured data
    setTimeout(() => {
      let botResponse = getAIAnswer(textToSend);
      setMessages((prev) => [...prev, { sender: "bot", text: botResponse }]);
      setIsTyping(false);
    }, 500);
  };

  const getAIAnswer = (query) => {
    const q = query.toLowerCase();

    // Ankpal Technologies query
    if (q.includes("ankpal") || q.includes("current") || q.includes("present") || q.includes("nest") || q.includes("vue")) {
      const ankpal = user_info.experience.find((e) => e.company.toLowerCase().includes("ankpal"));
      if (ankpal) {
        return `Jupin is currently working as a ${ankpal.position} at ${ankpal.company} (${ankpal.duration}).\n\nHighlights:\n• ${ankpal.highlights.join("\n• ")}\n\nTech Stack: ${ankpal.technologies.join(", ")}`;
      }
    }

    // Work Experience query
    if (q.includes("experience") || q.includes("company") || q.includes("work") || q.includes("history")) {
      const expSummary = user_info.experience
        .map((e) => `• ${e.position} at ${e.company} (${e.duration})`)
        .join("\n");
      return `Here is a summary of Jupin's work experience:\n\n${expSummary}\n\nAsk me about any specific company (Ankpal, Equality Healthcare, Prestious, or Simform) for details!`;
    }

    // Projects query
    if (q.includes("project") || q.includes("evitalrx") || q.includes("somnoware") || q.includes("robotesta")) {
      const projSummary = user_info.projects
        .map((p) => `• ${p.title} (${p.category}): ${p.technologies.join(", ")}`)
        .join("\n");
      return `Jupin has engineered several high-impact projects:\n\n${projSummary}`;
    }

    // Achievements & Coding Stats query
    if (q.includes("achievement") || q.includes("leetcode") || q.includes("codechef") || q.includes("contest") || q.includes("rank")) {
      const achSummary = user_info.achievements
        .map((a) => `🏆 ${a.title}: ${a.description}`)
        .join("\n");
      return `Jupin's key honors & competitive programming achievements:\n\n${achSummary}`;
    }

    // Tech Stack & Skills query
    if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language") || q.includes("database")) {
      const skillsSummary = user_info.skillCategories
        .map((c) => `• ${c.name}: ${c.skills.map((s) => s.name).join(", ")}`)
        .join("\n");
      return `Jupin's technical stack:\n\n${skillsSummary}`;
    }

    // Education query
    if (q.includes("education") || q.includes("college") || q.includes("school") || q.includes("cgpa") || q.includes("degree")) {
      const eduSummary = user_info.education
        .map((e) => `🎓 ${e.school} — ${e.degree} (${e.duration}, Grade: ${e.grade})`)
        .join("\n");
      return `Jupin's academic background:\n\n${eduSummary}`;
    }

    // Contact query
    if (q.includes("contact") || q.includes("hire") || q.includes("email") || q.includes("phone") || q.includes("reach")) {
      return `You can connect directly with Jupin:\n📧 Email: ${user_info.main.email}\n📞 Phone: ${user_info.main.phone}\n💼 LinkedIn: ${user_info.main.linkedin}\n💻 GitHub: ${user_info.main.github}`;
    }

    // Default overview response
    return `Jupin Lathiya is a ${user_info.main.role} with expertise in NestJS, Vue.js, React.js, TypeScript, Node.js, and Cloud Microservices.\n\nHe is currently working at Ankpal Technologies. Feel free to ask about his projects, skills, or contact info!`;
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative group flex items-center gap-2.5 px-4 py-3 rounded-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 text-white font-medium text-xs shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 hover:scale-105 transition-all duration-300"
          aria-label="Open AI Assistant"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-200"></span>
          </span>
          <FiCpu className="text-lg animate-pulse text-cyan-200" />
          <span className="font-semibold tracking-wide">Ask AI Assistant</span>
        </button>
      </div>

      {/* Chat Dialog Window */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-[100] w-[92vw] sm:w-[380px] h-[500px] rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-cyan-500/20 flex flex-col overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-cyan-600 to-indigo-600 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                <FiZap className="text-white text-base" />
              </div>
              <div>
                <h3 className="font-bold text-sm leading-none">Jupin AI Assistant</h3>
                <span className="text-[10px] text-cyan-100 font-mono">Dynamic Knowledge Base (user_info.js)</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-white/20 transition-colors"
            >
              <FiX className="text-lg" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto no-scrollbar space-y-3 bg-slate-50/50 dark:bg-slate-950/50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex gap-2 text-xs ${
                  msg.sender === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {msg.sender === "bot" && (
                  <div className="w-6 h-6 rounded-full bg-cyan-500/10 text-cyan-500 flex items-center justify-center shrink-0 mt-0.5">
                    <FiCpu className="text-xs" />
                  </div>
                )}
                <div
                  className={`max-w-[85%] p-3 rounded-2xl whitespace-pre-line leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-cyan-500 text-white rounded-br-none shadow-md shadow-cyan-500/20"
                      : "bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700/70 rounded-bl-none shadow-sm"
                  }`}
                >
                  {msg.text}
                </div>
                {msg.sender === "user" && (
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                    <FiUser className="text-xs" />
                  </div>
                )}
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="w-6 h-6 rounded-full bg-cyan-500/10 text-cyan-500 flex items-center justify-center">
                  <FiCpu className="text-xs" />
                </div>
                <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce [animation-delay:0.2s]"></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="p-2 bg-white dark:bg-slate-900 border-t border-slate-200/80 dark:border-slate-800/80 flex gap-1.5 overflow-x-auto no-scrollbar">
            {user_info.aiBot.suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(q)}
                className="text-[10px] font-mono whitespace-nowrap px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-cyan-500/10 hover:text-cyan-500 transition-colors shrink-0"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2">
            <input
              type="text"
              placeholder="Ask about Jupin's experience..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 bg-slate-100 dark:bg-slate-800/80 text-xs text-slate-800 dark:text-slate-200 px-3 py-2 rounded-xl focus:outline-none focus:ring-1 focus:ring-cyan-500 placeholder:text-slate-400"
            />
            <button
              onClick={() => handleSend()}
              className="p-2 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 transition-colors shadow-md shadow-cyan-500/20"
              aria-label="Send query"
            >
              <FiSend className="text-sm" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default AIAssistantModal;
