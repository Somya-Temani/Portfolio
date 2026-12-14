import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import {
  BookOpen,
  FileText,
  Compass,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
  CheckCircle2,
  Heart,
} from "lucide-react";
import { DIGESTS, CABINET_ITEMS } from "../data/portfolioData";

function DigestMiniDiagram({ id }) {
  if (id === "checkout-flows") {
    return (
      <div className="h-36 bg-[#0A0A0A] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
          <span>FUNNEL_FLOW</span>
          <span className="text-[#FF0000]">3 STEPS</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex-1 bg-white/5 border border-white/10 py-2 px-2 text-center font-mono text-[10px] text-white/75 group-hover:border-white/30 transition-colors">
            PDP
          </div>
          <span className="text-[#FF0000] text-xs">→</span>
          <div className="flex-1 bg-white/5 border border-white/10 py-2 px-2 text-center font-mono text-[10px] text-white/75 group-hover:border-white/30 transition-colors">
            CART
          </div>
          <span className="text-[#FF0000] text-xs">→</span>
          <div className="flex-1 bg-[#FF0000] text-black py-2 px-2 text-center font-mono text-[10px] font-bold">
            PAY ✓
          </div>
        </div>
        <div className="h-0.5 w-full bg-white/10 overflow-hidden">
          <div className="h-full w-1/3 group-hover:w-full bg-[#FF0000] transition-all duration-500" />
        </div>
      </div>
    );
  }

  if (id === "visiontalk-spatial") {
    return (
      <div className="h-36 bg-[#0A0A0A] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
          <span>SPATIAL_NODES</span>
          <span className="text-[#FADADD]">AR/VR</span>
        </div>
        <div className="relative h-14 flex items-center justify-center gap-3">
          <span className="w-9 h-9 border border-white/20 bg-white/5 flex items-center justify-center font-mono text-[9px] text-white/70 group-hover:-translate-x-1 transition-transform">
            AUTH
          </span>
          <span className="w-12 h-12 border border-[#FF0000] bg-[#FF0000]/15 flex items-center justify-center font-mono text-[9px] text-[#FF0000] font-bold group-hover:scale-110 transition-transform">
            CHAT
          </span>
          <span className="w-9 h-9 border border-white/20 bg-white/5 flex items-center justify-center font-mono text-[9px] text-white/70 group-hover:translate-x-1 transition-transform">
            RBAC
          </span>
        </div>
        <div className="font-mono text-[10px] text-white/45">Interactive Figma Prototype</div>
      </div>
    );
  }

  if (id === "hotel-encyclo") {
    return (
      <div className="h-36 bg-[#0A0A0A] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
          <span>DIRECTORY_CARD</span>
          <span className="text-[#FADADD]">4.8 ★</span>
        </div>
        <div className="space-y-1.5">
          <div className="h-3 w-3/4 bg-white/15 group-hover:bg-white/30 transition-colors" />
          <div className="h-2.5 w-1/2 bg-white/10" />
          <div className="flex gap-1.5 pt-1">
            <span className="px-2 py-0.5 bg-white/5 border border-white/10 font-mono text-[9px] text-white/65">
              AMENITIES
            </span>
            <span className="px-2 py-0.5 bg-[#FF0000]/20 border border-[#FF0000]/40 font-mono text-[9px] text-[#FF0000]">
              LOGIN
            </span>
          </div>
        </div>
        <div className="font-mono text-[10px] text-white/45">HTML • CSS • JavaScript</div>
      </div>
    );
  }

  if (id === "responsive-grids") {
    return (
      <div className="h-36 bg-[#0A0A0A] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
          <span>BREAKPOINTS</span>
          <span className="text-[#FF0000]">12 / 8 / 4</span>
        </div>
        <div className="flex items-end gap-2 h-14">
          <div className="flex-1 h-12 border border-white/25 bg-white/5 p-1 flex flex-col justify-end group-hover:border-[#FF0000] transition-colors">
            <span className="font-mono text-[8px] text-white/60">DESK</span>
          </div>
          <div className="w-14 h-10 border border-white/25 bg-white/5 p-1 flex flex-col justify-end group-hover:border-[#FADADD] transition-colors">
            <span className="font-mono text-[8px] text-white/60">TAB</span>
          </div>
          <div className="w-9 h-8 border border-[#FF0000] bg-[#FF0000]/15 p-1 flex flex-col justify-end">
            <span className="font-mono text-[8px] text-[#FF0000]">MOB</span>
          </div>
        </div>
        <div className="font-mono text-[10px] text-white/45">Unified Layout Tokens</div>
      </div>
    );
  }

  if (id === "microsoft-ux") {
    return (
      <div className="h-36 bg-[#0A0A0A] border border-white/10 p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
          <span>CERTIFIED_UX</span>
          <span className="text-[#FF0000]">APR 2025</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 border border-[#FF0000] bg-[#FF0000]/15 flex items-center justify-center font-display font-extrabold text-sm text-white group-hover:rotate-6 transition-transform">
            MS
          </div>
          <div>
            <p className="font-mono text-[10px] text-white/85">Design Thinking</p>
            <p className="font-mono text-[9px] text-white/50">Empathy → Wireframe → Test</p>
          </div>
        </div>
        <div className="font-mono text-[10px] text-[#FADADD]">Microsoft UX Foundations</div>
      </div>
    );
  }

  return (
    <div className="h-36 bg-[#0A0A0A] border border-white/10 p-4 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[10px] font-mono text-white/45">
        <span>AI_WORKFLOW</span>
        <span className="text-[#FF0000]">JUN 2024</span>
      </div>
      <div className="border border-white/15 bg-white/5 px-3 py-2 flex items-center justify-between">
        <span className="font-mono text-[10px] text-white/80">
          &gt; synthesize UX notes_
        </span>
        <span className="w-2 h-2 rounded-full bg-[#FF0000] animate-pulse" />
      </div>
      <div className="font-mono text-[10px] text-white/45">LinkedIn Generative AI</div>
    </div>
  );
}

function HandFanDigestCard({ d, idx, progress, isMediumDesktop, onOpen }) {
  const [hovered, setHovered] = useState(false);
  const offset = idx - 2.5; // -2.5, -1.5, -0.5, +0.5, +1.5, +2.5
  const xStep = isMediumDesktop ? 116 : 142;
  const x = useTransform(progress, [0.05, 0.78], [offset * 10, offset * xStep]);
  const y = useTransform(
    progress,
    [0.05, 0.78],
    [Math.abs(offset) * 3, offset * offset * (isMediumDesktop ? 8.5 : 10)]
  );
  const rotate = useTransform(progress, [0.05, 0.78], [offset * 1.6, offset * (isMediumDesktop ? 6.2 : 7.2)]);
  const scale = useTransform(progress, [0.05, 0.78], [0.92, 1]);

  return (
    /* Outer wrapper owns scroll transforms exclusively so hover never overwrites MotionValues */
    <motion.div
      style={{
        x,
        y,
        rotate,
        scale,
        zIndex: hovered ? 40 : 10 + idx,
        marginLeft: isMediumDesktop ? "-102px" : "-118px",
        transformOrigin: "bottom center",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="absolute left-1/2 bottom-12 w-[204px] xl:w-[236px]"
    >
      <motion.button
        type="button"
        animate={{
          y: hovered ? -28 : 0,
          scale: hovered ? 1.06 : 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 24 }}
        onClick={onOpen}
        className="group w-full min-h-[305px] text-left ref-card bg-[#0d0d0d] p-4 flex flex-col justify-between cursor-pointer shadow-[0_18px_40px_rgba(0,0,0,0.85)] hover:border-[#FF0000]/70 hover:shadow-[0_24px_50px_rgba(255,0,0,0.18)] transition-colors"
      >
        <div>
          <div className="mb-4">
            <DigestMiniDiagram id={d.id} />
          </div>

          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[10px] tracking-[0.14em] text-[#FF0000] uppercase font-semibold">
              {d.readTime}
            </p>
            <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#FF0000] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </div>

          <h3 className="font-display font-bold text-lg text-white group-hover:text-[#FADADD] transition-colors mt-1.5 leading-snug">
            {d.title}
          </h3>
          <p className="font-mono text-[10px] tracking-[0.1em] text-white/55 uppercase mt-1 leading-relaxed line-clamp-2">
            {d.kicker}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
          <span className="font-mono text-[9px] tracking-wider px-2.5 py-0.5 border border-white/15 rounded-full text-white/80">
            {d.tag}
          </span>
          <span className="font-mono text-[9px] text-white/45 group-hover:text-white transition-colors">
            OPEN →
          </span>
        </div>
      </motion.button>
    </motion.div>
  );
}

function GridDigestCard({ d, onOpen }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onOpen}
      className="group text-left ref-card p-5 flex flex-col justify-between cursor-pointer"
    >
      <div>
        <div className="mb-5">
          <DigestMiniDiagram id={d.id} />
        </div>

        <div className="flex items-center justify-between gap-2">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[#FF0000] uppercase font-semibold">
            {d.readTime}
          </p>
          <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#FF0000] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </div>

        <h3 className="font-display font-bold text-xl text-white group-hover:text-[#FADADD] transition-colors mt-1.5">
          {d.title}
        </h3>
        <p className="font-mono text-[10px] tracking-[0.12em] text-white/55 uppercase mt-1 leading-relaxed">
          {d.kicker}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="font-mono text-[10px] tracking-wider px-3 py-1 border border-white/15 rounded-full text-white/80">
          {d.tag}
        </span>
        <span className="font-mono text-[10px] text-white/45 group-hover:text-white transition-colors">
          OPEN LOG →
        </span>
      </div>
    </motion.button>
  );
}

export default function DigestsCabinetSection() {
  const [activeDigestIdx, setActiveDigestIdx] = useState(null);
  const [likes, setLikes] = useState({});
  const [activeCabinetIdx, setActiveCabinetIdx] = useState(0);
  const [isMediumDesktop, setIsMediumDesktop] = useState(false);
  const activeCabinet = CABINET_ITEMS[activeCabinetIdx];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (max-width: 1279px)");
    const sync = () => setIsMediumDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const digestsRef = useRef(null);
  const { scrollYProgress: digestsProgress } = useScroll({
    target: digestsRef,
    offset: ["start start", "end end"],
  });

  const selectedDigest = activeDigestIdx !== null ? DIGESTS[activeDigestIdx] : null;

  useEffect(() => {
    if (activeDigestIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveDigestIdx(null);
      if (e.key === "ArrowRight") {
        setActiveDigestIdx((i) => (i + 1) % DIGESTS.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveDigestIdx((i) => (i - 1 + DIGESTS.length) % DIGESTS.length);
      }
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [activeDigestIdx]);

  const toggleLike = (id) => {
    setLikes((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-28 py-16">
      {/* / DIGESTS (Sticky Scroll-Driven Hand Fan + Interactive Field Notes) */}
      <section
        ref={digestsRef}
        id="digests"
        className="relative lg:h-[175vh]"
      >
        <div className="lg:sticky lg:top-20">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="text-center mb-10"
          >
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.06em] text-white">
              / DIGESTS
            </h2>
            <p className="mt-3 text-sm sm:text-base text-white/60 flex items-center justify-center gap-2 italic font-serif">
              <FileText className="w-4 h-4 text-white/70 not-italic" />
              <span>Interactive UX field notes — click any card to open the full log</span>
            </p>
          </motion.div>

          {/* Desktop: Hand-of-cards fan arc driven by scroll */}
          <div className="hidden lg:block relative h-[430px] w-full max-w-5xl mx-auto mt-4">
            {DIGESTS.map((d, idx) => (
              <HandFanDigestCard
                key={d.id}
                d={d}
                idx={idx}
                progress={digestsProgress}
                isMediumDesktop={isMediumDesktop}
                onOpen={() => setActiveDigestIdx(idx)}
              />
            ))}
          </div>

          {/* Mobile & Tablet: Clean non-overlapping grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
            {DIGESTS.map((d, idx) => (
              <GridDigestCard
                key={d.id}
                d={d}
                onOpen={() => setActiveDigestIdx(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* / CABINET */}
      <section id="cabinet">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-center mb-14"
        >
          <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.06em] text-white">
            / CABINET
          </h2>
          <p className="mt-3 text-sm sm:text-base text-white/60 flex items-center justify-center gap-2 italic font-serif">
            <BookOpen className="w-4 h-4 text-white/70 not-italic" />
            <span>Wearing a few too many hats from my bottom drawer (foundation)</span>
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: SINCE + Interactive Capabilities Stack */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="bg-[#FF0000] text-black font-mono font-bold text-[10px] px-2 py-0.5 uppercase tracking-wider">
                SINCE
              </span>
              <span className="font-mono text-xs text-white/80">2024 — PRESENT</span>
            </div>

            <p className="text-sm text-white/60 mb-6 max-w-sm">
              I have engaged professionally across these core areas of UI/UX &amp; web craft:
            </p>

            <div className="space-y-1.5">
              {CABINET_ITEMS.map((item, idx) => {
                const isActive = idx === activeCabinetIdx;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onMouseEnter={() => setActiveCabinetIdx(idx)}
                    onClick={() => setActiveCabinetIdx(idx)}
                    className={`w-full text-left font-display font-bold text-xl sm:text-3xl lg:text-4xl tracking-tight py-1.5 transition-all cursor-pointer flex items-center gap-2.5 sm:gap-3 ${
                      isActive ? "text-white translate-x-2" : "text-white/30 hover:text-white/65"
                    }`}
                  >
                    <span>{item.name}</span>
                    {isActive && <ArrowUpRight className="w-6 h-6 text-[#FF0000]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tilted Live Preview Card */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCabinet.name}
                initial={{ opacity: 0, rotate: -4, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, rotate: -2, y: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 2, y: -10, scale: 0.96 }}
                whileHover={{ rotate: 0, scale: 1.02, y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 22 }}
                className="w-full max-w-md bg-white text-[#080808] p-7 sm:p-8 shadow-2xl border border-white/20 cursor-pointer"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#FF0000] font-bold">
                    {activeCabinet.name}
                  </span>
                  <Compass className="w-4 h-4 text-black/50" />
                </div>

                <h3 className="font-display font-bold text-2xl sm:text-3xl leading-tight">
                  {activeCabinet.previewTitle}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-black/70 leading-relaxed">
                  {activeCabinet.previewDesc}
                </p>

                <div className="mt-6 pt-5 border-t border-black/10 flex flex-wrap gap-2">
                  {activeCabinet.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] font-medium px-3 py-1 bg-[#F3F3F3] text-black/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Interactive Digest Reader Modal */}
      <AnimatePresence>
        {selectedDigest && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveDigestIdx(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={`${selectedDigest.title} Field Note`}
              className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-[#0D0D0D] border border-white/15 shadow-2xl"
            >
              <div className="sticky top-0 z-10 px-4 sm:px-6 py-4 border-b border-white/10 bg-[#080808] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[10px] px-2.5 py-1 bg-[#FF0000] text-black font-bold">
                    LOG_0{activeDigestIdx + 1}
                  </span>
                  <span className="font-mono text-xs text-white/60">
                    {selectedDigest.tag} • {selectedDigest.readTime}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveDigestIdx(null)}
                  aria-label="Close Field Note"
                  className="w-9 h-9 border border-white/15 bg-[#111111] text-white hover:bg-[#FF0000] hover:text-black flex items-center justify-center cursor-pointer transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 sm:p-8 space-y-5 sm:space-y-6">
                <div>
                  <p className="font-mono text-[11px] tracking-[0.16em] text-[#FF0000] uppercase">
                    {selectedDigest.kicker}
                  </p>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1">
                    {selectedDigest.title}
                  </h3>
                </div>

                {/* Key Takeaway Callout */}
                <div className="bg-[#FADADD] text-[#080808] p-4 border border-black/15">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-black/70">
                    TL;DR TAKEAWAY
                  </span>
                  <p className="font-display font-bold text-base sm:text-lg mt-1 leading-snug">
                    {selectedDigest.keyTakeaway}
                  </p>
                </div>

                {/* Field Notes */}
                <ul className="space-y-2.5">
                  {selectedDigest.bullets.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm sm:text-base bg-[#080808] border border-white/10 p-3.5 text-white/85"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-[#FF0000] mt-1" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {/* Modal Footer: Like + Prev/Next Log */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => toggleLike(selectedDigest.id)}
                    className="px-4 py-2 border border-white/15 bg-[#080808] hover:border-[#FF0000] text-white font-mono text-xs flex items-center gap-2 cursor-pointer transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 fill-[#FF0000] text-[#FF0000]" />
                    <span>Helpful ({(likes[selectedDigest.id] || 0) + 12})</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveDigestIdx((i) => (i - 1 + DIGESTS.length) % DIGESTS.length)
                      }
                      className="px-3.5 py-2 border border-white/15 bg-[#080808] hover:bg-white hover:text-black text-white font-mono text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>Prev</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveDigestIdx((i) => (i + 1) % DIGESTS.length)}
                      className="px-3.5 py-2 border border-white/15 bg-[#080808] hover:bg-[#FF0000] hover:text-black hover:border-[#FF0000] text-white font-mono text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <span>Next</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
