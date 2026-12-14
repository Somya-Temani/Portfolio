import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight, Check, Mail, Send, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ContactFooter({ onCopyEmail, emailCopied }) {
  const [composeOpen, setComposeOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState("UI/UX Design Opportunity / Collaboration");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!composeOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") setComposeOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [composeOpen]);

  const buildGmailUrl = () => {
    const fullBody = senderName
      ? `Hi Somya,\n\n${message || "I saw your UI/UX portfolio and would love to connect!"}\n\nBest,\n${senderName}`
      : message || "Hi Somya,\n\nI saw your UI/UX portfolio and would love to connect!";
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: PROFILE.email,
      su: subject || "Portfolio Inquiry",
      body: fullBody,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  };

  const buildMailtoUrl = () => {
    const fullBody = senderName
      ? `Hi Somya,\n\n${message || "I saw your UI/UX portfolio and would love to connect!"}\n\nBest,\n${senderName}`
      : message || "Hi Somya,\n\nI saw your UI/UX portfolio and would love to connect!";
    const params = new URLSearchParams({
      subject: subject || "Portfolio Inquiry",
      body: fullBody,
    });
    return `mailto:${PROFILE.email}?${params.toString()}`;
  };

  return (
    <>
      {/* Light Editorial Contrast Band */}
      <section id="about" className="bg-[#F5F5F5] text-[#080808] py-16 sm:py-28">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-xl mx-auto mb-12 sm:mb-16">
            <p className="font-display text-lg sm:text-2xl leading-relaxed text-[#080808]/85">
              Every product begins with a real user need—translating research and wireframes into responsive interfaces that feel effortless.
            </p>
            <a
              href="#contact"
              className="mt-8 inline-flex w-10 h-10 rounded-full border border-black/20 items-center justify-center hover:bg-black hover:text-white transition-colors"
              aria-label="Scroll to Connect"
            >
              <ArrowDown className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center text-center md:text-left">
            <div className="md:col-span-6">
              <p className="font-hand text-2xl sm:text-4xl font-semibold leading-snug text-[#D90000]">
                {PROFILE.lightQuote}
              </p>
            </div>

            <div className="md:col-span-3 flex justify-center">
              <div className="w-44 h-52 overflow-hidden bg-black border border-black/15">
                <img
                  src={PROFILE.avatar}
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top grayscale contrast-[1.18]"
                />
              </div>
            </div>

            <div className="md:col-span-3 text-xs sm:text-sm text-[#080808]/75 leading-relaxed">
              <p>{PROFILE.aboutShort}</p>
              <button
                type="button"
                onClick={() => setComposeOpen(true)}
                className="mt-4 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-black border-b border-black pb-0.5 hover:text-[#D90000] hover:border-[#D90000] transition-colors cursor-pointer"
              >
                <span>Start a Conversation</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Dark Conversational Footer */}
      <footer id="contact" className="bg-[#080808] py-14 sm:py-20 px-4 sm:px-6 text-center">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-display font-bold text-[32px] sm:text-6xl lg:text-[90px] tracking-tight text-white leading-[1.04] break-words">
            coffee? chai? conversations!
          </h2>

          {/* Email Trigger + Copy */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setComposeOpen(true)}
              className="font-mono text-sm sm:text-base text-white/85 hover:text-[#FF0000] transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Mail className="w-4 h-4 text-[#FF0000]" />
              <span>{PROFILE.email}</span>
            </button>

            <button
              type="button"
              onClick={onCopyEmail}
              className="font-mono text-[11px] px-3 py-1 border border-white/15 text-white/70 hover:text-white hover:border-[#FF0000] transition-colors cursor-pointer"
            >
              {emailCopied ? (
                <span className="inline-flex items-center gap-1 text-[#85EE00]">
                  <Check className="w-3 h-3" /> COPIED
                </span>
              ) : (
                "COPY EMAIL"
              )}
            </button>
          </div>

          {/* Horizontal Monochrome Social Links (matching 00:34) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10">
            {PROFILE.quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs tracking-[0.2em] text-white/70 hover:text-[#FF0000] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-white/10 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="font-mono text-[10px] tracking-[0.22em] text-white/40 uppercase">
              MADE WITH CAFFEINE, PIXELS &amp; CURIOSITY • {PROFILE.name.toUpperCase()} ©{new Date().getFullYear()}
            </p>

            <a
              href="#hero-banner"
              className="font-mono text-[10px] tracking-[0.2em] text-white/55 hover:text-[#FF0000] transition-colors inline-flex items-center gap-1"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3 h-3" />
            </a>
          </div>
        </div>
      </footer>

      {/* Interactive Email Composer Modal */}
      <AnimatePresence>
        {composeOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setComposeOpen(false)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label="Send Email to Somya"
              className="w-full max-w-lg max-h-[90dvh] overflow-y-auto bg-[#0D0D0D] border border-white/15 shadow-2xl text-left"
            >
              <div className="px-6 py-4 border-b border-white/10 bg-[#080808] flex items-center justify-between">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[#FF0000] font-semibold">
                    Quick Message
                  </span>
                  <h3 className="font-display font-bold text-lg text-white">
                    Message {PROFILE.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setComposeOpen(false)}
                  aria-label="Close Email Modal"
                  className="w-9 h-9 border border-white/15 bg-[#0D0D0D] text-white hover:bg-[#FF0000] hover:text-black flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between bg-[#080808] border border-white/10 px-4 py-2.5 text-xs">
                  <span className="text-white/70">
                    To: <strong className="text-white font-mono">{PROFILE.email}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={onCopyEmail}
                    className="font-mono font-semibold text-[#FF0000] hover:underline cursor-pointer"
                  >
                    {emailCopied ? "Copied ✓" : "Copy"}
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/75 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g., Alex from Design Team"
                    className="w-full bg-[#080808] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF0000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/75 mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-[#080808] border border-white/15 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FF0000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/75 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about your role, project, or collaboration idea..."
                    className="w-full bg-[#080808] border border-white/15 px-4 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#FF0000] resize-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-2.5 pt-2">
                  <a
                    href={buildGmailUrl()}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 bg-[#FF0000] hover:bg-white text-black px-5 py-3 text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open in Gmail</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={buildMailtoUrl()}
                    className="bg-[#080808] hover:bg-white/10 text-white border border-white/15 px-5 py-3 text-xs font-mono uppercase tracking-wider transition-colors"
                  >
                    Mail App
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
