import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { label: "ABOUT", href: "#about" },
  { label: "WORK", href: "#selected-work" },
  { label: "LOGS", href: "#digests" },
  { label: "CABINET", href: "#cabinet" },
  { label: "SANDBOX", href: "#side-quests" },
];

export default function Navbar({ onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-5 left-0 right-0 z-50 px-4 flex justify-center pointer-events-none">
      {/* Rectangular Architectural Nav Bar (matching reference video) */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="pointer-events-auto bg-[#111111]/90 backdrop-blur-md border border-white/15 px-3 py-2 flex items-center gap-4 sm:gap-7 shadow-2xl"
      >
        {/* Monogram */}
        <a
          href="#hero-banner"
          className="font-display font-extrabold text-2xl tracking-tighter text-[#FF0000] leading-none pl-1 hover:opacity-85 transition-opacity"
        >
          {PROFILE.monogram}
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[11px] font-medium tracking-[0.14em] text-white/80 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Solid Red Rectangular CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenResume}
            className="bg-[#FF0000] hover:bg-[#D90000] text-black font-mono font-bold text-[11px] tracking-[0.14em] px-4 py-2 transition-colors cursor-pointer"
          >
            RESUME
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle Menu"
            className="md:hidden border border-white/15 p-2 text-white"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="pointer-events-auto md:hidden fixed top-20 left-4 right-4 max-h-[calc(100dvh-6rem)] overflow-y-auto bg-[#111111] border border-white/15 p-4 flex flex-col gap-2 shadow-2xl"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 text-xs font-mono tracking-[0.16em] text-white/85 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
