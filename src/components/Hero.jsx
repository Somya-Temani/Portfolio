import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Laptop, BookOpen, PenTool, LayoutGrid } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIdx((i) => (i + 1) % PROFILE.spacedRoles.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="hero-banner"
      className="relative pt-24 pb-12 sm:pt-32 sm:pb-20 overflow-hidden bg-[#080808]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {/* Centered Monochrome Portrait + Floating Objects + Tilted Pink Note Card */}
        <div className="relative w-64 h-68 sm:w-96 sm:h-88 flex items-center justify-center">
          {/* Floating Monochrome Studio Object 1: Laptop (Left) */}
          <motion.div
            animate={{ y: [0, -8, 0], rotate: [-12, -8, -12] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut" }}
            className="hidden sm:flex absolute left-0 top-20 w-20 h-16 bg-[#171717] border border-white/15 items-center justify-center text-white/75 shadow-2xl"
          >
            <Laptop className="w-8 h-8 stroke-[1.5]" />
          </motion.div>

          {/* Floating Monochrome Studio Object 2: Chess / Pen Tool (Top Right) */}
          <motion.div
            animate={{ y: [0, 8, 0], rotate: [10, 16, 10] }}
            transition={{ repeat: Infinity, duration: 4.8, ease: "easeInOut" }}
            className="hidden sm:flex absolute right-4 top-8 w-14 h-14 bg-[#171717] border border-white/15 items-center justify-center text-white/75 shadow-2xl"
          >
            <PenTool className="w-6 h-6 stroke-[1.5]" />
          </motion.div>

          {/* Floating Monochrome Studio Object 3: Sketchbook (Bottom Right) */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [-8, -4, -8] }}
            transition={{ repeat: Infinity, duration: 6, delay: 0.5, ease: "easeInOut" }}
            className="hidden sm:flex absolute right-0 bottom-12 w-20 h-16 bg-[#171717] border border-white/15 items-center justify-center text-white/75 shadow-2xl"
          >
            <BookOpen className="w-7 h-7 stroke-[1.5]" />
          </motion.div>

          {/* Floating Monochrome Studio Object 4: Cabinet/Grid (Far Right) */}
          <motion.div
            animate={{ y: [0, 6, 0], rotate: [6, 10, 6] }}
            transition={{ repeat: Infinity, duration: 5.2, delay: 0.9, ease: "easeInOut" }}
            className="hidden md:flex absolute -right-14 top-32 w-16 h-16 bg-[#141414] border border-white/10 items-center justify-center text-white/60 shadow-xl"
          >
            <LayoutGrid className="w-6 h-6 stroke-[1.5]" />
          </motion.div>

          {/* Main Monochrome Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-60 h-68 sm:w-72 sm:h-80 overflow-hidden"
          >
            <img
              src={PROFILE.avatar}
              alt={PROFILE.name}
              style={{
                maskImage:
                  "radial-gradient(ellipse 76% 80% at 50% 42%, black 52%, transparent 98%)",
                WebkitMaskImage:
                  "radial-gradient(ellipse 76% 80% at 50% 42%, black 52%, transparent 98%)",
              }}
              className="w-full h-full object-cover object-top grayscale contrast-[1.18] brightness-95"
            />
            {/* Seamless Fade Into Dark Background */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent" />
          </motion.div>

          {/* Tilted Blush-Pink Handwritten Note Card */}
          <motion.div
            initial={{ opacity: 0, rotate: -10, y: 12 }}
            animate={{ opacity: 1, rotate: -6, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.04 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="absolute bottom-5 left-0 sm:bottom-7 sm:left-12 bg-[#FADADD] text-[#111111] px-3 py-2 sm:px-4 sm:py-2.5 shadow-2xl border border-black/15 text-left"
          >
            <p className="font-hand text-base sm:text-lg font-bold leading-tight">
              {PROFILE.noteCardLabel}
            </p>
            <p className="font-hand text-sm text-[#111111]/80 leading-tight">
              {PROFILE.noteCardSub}
            </p>
          </motion.div>
        </div>

        {/* Spaced Rotating Role Label */}
        <div className="h-5 overflow-hidden mt-2 mb-3">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIdx}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] sm:tracking-[0.35em] text-white/60 uppercase"
            >
              {PROFILE.spacedRoles[roleIdx]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Big Centered Display Name */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="font-display font-bold text-[38px] sm:text-7xl lg:text-[82px] leading-none tracking-tight text-white"
        >
          {PROFILE.name}
        </motion.h1>

        {/* Crisp 1-Line Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mt-4 text-sm sm:text-lg text-white/60 max-w-lg"
        >
          {PROFILE.heroSubtitle}
        </motion.p>

        {/* Centered Pill Anchor Button */}
        <motion.a
          href="#selected-work"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-7 inline-flex items-center gap-2.5 border border-white/15 bg-[#111111] hover:border-[#FF0000] px-5 py-2.5 rounded-full text-[11px] font-mono tracking-[0.18em] text-white/80 hover:text-white transition-colors"
        >
          <span className="w-5 h-5 rounded-full bg-[#FF0000] text-black flex items-center justify-center">
            <ArrowDown className="w-3 h-3" />
          </span>
          <span>SKILLS &amp; SELECTED WORK</span>
        </motion.a>

        {/* Sliding Monochrome Strip (matching reference marquee) */}
        <div className="mt-10 sm:mt-12 w-full relative overflow-hidden py-2">
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#080808] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#080808] to-transparent z-10" />
          <div className="animate-marquee opacity-55 hover:opacity-90 transition-opacity">
            {[
              ...PROFILE.collaborations,
              ...PROFILE.collaborations,
              ...PROFILE.collaborations,
              ...PROFILE.collaborations,
            ].map((item, idx) => (
                <div key={`${item}-${idx}`} className="flex items-center gap-5 sm:gap-8 px-3 sm:px-5">
                  <span className="font-mono text-[11px] tracking-[0.22em] text-white whitespace-nowrap">
                    {item}
                  </span>
                  <span className="text-[#FF0000] text-xs">•</span>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
