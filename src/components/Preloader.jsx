import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PROFILE } from "../data/portfolioData";

const LOADING_MESSAGES = [
  "Aligning pixels to the 8pt grid...",
  "Making the button 2px cleaner...",
  "Blaming the developers for it instead...",
  "Polishing micro-interactions...",
];

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2200; // 2.2s smooth loading sequence

    let rafId;
    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min((elapsed / duration) * 100, 100);
      setProgress(pct);

      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          onComplete();
        }, 220);
      }
    };

    rafId = requestAnimationFrame(tick);

    const msgTimer = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 620);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(msgTimer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -24 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[100] bg-[#080808] text-[#F5F5F5] flex flex-col items-center justify-center px-6"
    >
      <div className="flex flex-col items-center text-center max-w-sm w-full">
        {/* Animated Avatar Head */}
        <motion.div
          animate={{ y: [0, -7, 0], rotate: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#FF0000]/80 bg-[#141414] shadow-2xl shadow-[#FF0000]/15 mb-6"
        >
          <img
            src={PROFILE.avatar}
            alt={PROFILE.name}
            className="w-full h-full object-cover object-top grayscale contrast-[1.18] brightness-95"
          />
        </motion.div>

        {/* Designer Name */}
        <h1 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-white">
          {PROFILE.name}
        </h1>

        {/* Rotating Witty UX Message */}
        <div className="h-6 mt-2.5 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={msgIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="font-mono text-xs text-white/60"
            >
              {LOADING_MESSAGES[msgIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Red Progress Track (matching reference bar) */}
        <div className="mt-6 w-52 h-1.5 bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#FF0000] rounded-full transition-all duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
}
