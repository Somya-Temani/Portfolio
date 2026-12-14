import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Somya Temani Resume Summary"
            className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#0D0D0D] border border-white/15 shadow-2xl"
          >
            <div className="sticky top-0 bg-[#080808] border-b border-white/10 px-4 sm:px-6 py-4 flex items-center justify-between gap-3">
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-[#FF0000]">
                  CURRICULUM VITAE
                </span>
                <h3 className="font-display font-bold text-xl text-white">
                  {PROFILE.name} — UI/UX Designer
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Resume"
                className="w-9 h-9 border border-white/15 bg-[#111111] text-white hover:bg-[#FF0000] hover:text-black flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-6 text-sm">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF0000] mb-2">
                  EXPERIENCE
                </p>
                <div className="space-y-3">
                  <div className="border border-white/10 bg-[#080808] p-4">
                    <div className="flex justify-between gap-2 flex-wrap">
                      <p className="font-bold text-white">UI/UX Design Intern</p>
                      <span className="font-mono text-xs text-white/55">May 2026 – Present</span>
                    </div>
                    <p className="text-white/70 mt-1">
                      Redesigning e-commerce landing, product, and checkout flows in Figma across desktop, tablet, and mobile.
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#080808] p-4">
                    <div className="flex justify-between gap-2 flex-wrap">
                      <p className="font-bold text-white">Freelance UI/UX Designer &amp; Frontend Dev</p>
                      <span className="font-mono text-xs text-white/55">Jan 2026 – Present</span>
                    </div>
                    <p className="text-white/70 mt-1">
                      Designed wireframes, prototypes, and user flows in Figma and implemented responsive frontend code.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-[#FF0000] mb-2">
                  CERTIFICATIONS &amp; TOOLS
                </p>
                <div className="border border-white/10 bg-[#080808] p-4 space-y-2 text-white/75">
                  <p>• Foundations of User Experience and Design Thinking — Microsoft (April 2025)</p>
                  <p>• Generative AI — LinkedIn (June 2024)</p>
                  <p className="font-mono text-xs text-white/55 pt-2">
                    Figma • Adobe XD • HTML • CSS • JavaScript • C++ • GitHub • VS Code • Canva
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#FF0000] text-black font-mono font-bold text-xs px-5 py-2.5 flex items-center gap-1.5 hover:bg-white transition-colors"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${PROFILE.email}`}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/15 text-white font-mono text-xs px-5 py-2.5 flex items-center gap-1.5 hover:border-[#FF0000]"
                >
                  <span>{PROFILE.email}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
