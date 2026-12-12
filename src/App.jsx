import { useState, useEffect, useCallback } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import Navbar from "./components/Navbar";
import Preloader from "./components/Preloader";
import Hero from "./components/Hero";
import WordRevealSection from "./components/WordRevealSection";
import WorkSection from "./components/WorkSection";
import DigestsCabinetSection from "./components/DigestsCabinetSection";
import TokensOfSelfSection from "./components/TokensOfSelfSection";
import SideQuestsSection from "./components/SideQuestsSection";
import ContactFooter from "./components/ContactFooter";
import CaseStudyModal from "./components/CaseStudyModal";
import ResumeModal from "./components/ResumeModal";
import { PROFILE } from "./data/portfolioData";

const SECTIONS = [
  { id: "hero-banner", label: "Intro" },
  { id: "ethos", label: "Ethos" },
  { id: "selected-work", label: "Showcase" },
  { id: "digests", label: "Digests" },
  { id: "cabinet", label: "Cabinet" },
  { id: "side-quests", label: "Sandbox" },
  { id: "about", label: "About" },
  { id: "contact", label: "Connect" },
];

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeSection, setActiveSection] = useState("hero-banner");

  const handlePreloaderDone = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLoading]);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 60) {
        setActiveSection("contact");
        return;
      }

      const triggerY = window.innerHeight * 0.38;
      let current = SECTIONS[0].id;

      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY) {
            current = id;
          }
        }
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const el = document.createElement("textarea");
      el.value = PROFILE.email;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2600);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] relative">
      {/* Intro Loading Screen */}
      <AnimatePresence>
        {isLoading && <Preloader onComplete={handlePreloaderDone} />}
      </AnimatePresence>

      {/* Top Crimson Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] bg-[#FF0000] origin-left z-[60]"
      />

      {/* Right-Edge Animated Section Scroll Tracker */}
      <aside
        aria-label="Section scroll indicator"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2.5"
      >
        {SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              onClick={(e) => scrollToSection(e, sec.id)}
              className="group flex items-center gap-2 py-0.5 cursor-pointer"
            >
              <span
                className={`font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 transition-all ${
                  isActive
                    ? "opacity-100 bg-[#FF0000] text-black font-bold"
                    : "opacity-0 group-hover:opacity-100 bg-[#141414] text-white border border-white/15"
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? "w-2.5 h-6 bg-[#FF0000] ring-4 ring-[#FF0000]/20"
                    : "w-1.5 h-1.5 bg-white/30 group-hover:bg-[#FF0000]"
                }`}
              />
            </a>
          );
        })}
      </aside>

      <Navbar onOpenResume={() => setResumeOpen(true)} />

      <main>
        <Hero />

        <WordRevealSection
          id="ethos"
          leftMeta="+ MY ETHOS"
          centerMeta={PROFILE.copyrightTag}
          rightMeta={PROFILE.locationCoords}
          text={PROFILE.ethosStatement}
        />

        <WorkSection onSelectCase={setSelectedCase} />

        <DigestsCabinetSection />

        <WordRevealSection
          id="approach"
          centered
          text={PROFILE.approachStatement}
        />

        <TokensOfSelfSection />

        <SideQuestsSection />
      </main>

      <ContactFooter onCopyEmail={handleCopyEmail} emailCopied={emailCopied} />

      <CaseStudyModal
        project={selectedCase}
        onClose={() => setSelectedCase(null)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Copy Email Toast */}
      <AnimatePresence>
        {emailCopied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="fixed bottom-6 right-6 z-50 bg-[#FF0000] text-black font-mono text-xs font-bold px-5 py-3 shadow-lg"
          >
            COPIED {PROFILE.email.toUpperCase()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
