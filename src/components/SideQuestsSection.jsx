import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion";
import {
  Sparkles,
  Layers,
  Monitor,
  Tablet,
  Smartphone,
  Sliders,
  Code2,
  Compass,
  Heart,
  ShoppingBag,
  Check,
  ArrowUpRight,
  Eye,
} from "lucide-react";
import { SANDBOX_MOMENTS, PROFILE } from "../data/portfolioData";

const LAB_META = [
  { id: "wireframing", icon: Layers, label: "Lo-Fi -> Hi-Fi Morph" },
  { id: "responsive", icon: Monitor, label: "Breakpoint Reflow" },
  { id: "tokens", icon: Code2, label: "Live Token Studio" },
  { id: "thinking", icon: Compass, label: "UX Friction Audit" },
];

const ACCENTS = [
  { id: "crimson", label: "CRIMSON", hex: "#FF0000", textOnBg: "#080808" },
  { id: "blush", label: "BLUSH", hex: "#FADADD", textOnBg: "#080808" },
  { id: "mono", label: "PURE", hex: "#F5F5F5", textOnBg: "#080808" },
];

/* -------------------------------------------------------
 * Lab 01: Interactive Wireframe -> Hi-Fi Interface Morph
 * ----------------------------------------------------- */
function WireframeLab() {
  const [fidelity, setFidelity] = useState(72);
  const isWireframe = fidelity < 45;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF0000] uppercase">
            EXPERIMENT 01 // FIDELITY SLIDER
          </p>
          <h3 className="font-display font-bold text-xl text-white mt-0.5">
            Wireframe Architecture to Polished UI
          </h3>
        </div>

        <div className="flex items-center gap-1.5 bg-[#080808] border border-white/12 p-1">
          <button
            type="button"
            onClick={() => setFidelity(15)}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer transition-colors ${
              isWireframe
                ? "bg-[#FF0000] text-black font-bold"
                : "text-white/60 hover:text-white"
            }`}
          >
            LO-FI
          </button>
          <button
            type="button"
            onClick={() => setFidelity(100)}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer transition-colors ${
              !isWireframe
                ? "bg-[#FF0000] text-black font-bold"
                : "text-white/60 hover:text-white"
            }`}
          >
            HI-FI
          </button>
        </div>
      </div>

      {/* Live Morphing Mockup Canvas */}
      <div className="bg-[#080808] border border-white/12 p-4 sm:p-5 space-y-4">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2">
            <span
              className="w-3 h-3 rounded-full transition-colors duration-300"
              style={{
                backgroundColor: isWireframe ? "transparent" : "#FF0000",
                border: isWireframe ? "1px dashed rgba(255,255,255,0.4)" : "none",
              }}
            />
            <span className="font-mono text-[10px] text-white/70">
              {isWireframe ? "[BRAND_NAV_SLOT]" : "SEASO // STOREFRONT"}
            </span>
          </div>
          <span className="font-mono text-[9px] text-white/40">
            FIDELITY: {fidelity}%
          </span>
        </div>

        {/* Hero skeleton -> Rich card */}
        <div className="grid grid-cols-12 gap-3 items-stretch">
          <div
            className={`col-span-7 p-3.5 transition-all duration-300 flex flex-col justify-between ${
              isWireframe
                ? "border border-dashed border-white/25 bg-transparent"
                : "border border-white/15 bg-[#121212]"
            }`}
          >
            {isWireframe ? (
              <div className="space-y-2.5">
                <div className="h-2.5 w-20 border border-dashed border-[#FF0000]/60" />
                <div className="h-4 w-full border border-dashed border-white/30" />
                <div className="h-4 w-4/5 border border-dashed border-white/30" />
                <div className="h-7 w-28 border border-[#FF0000]/70 flex items-center justify-center font-mono text-[9px] text-[#FF0000]">
                  [CTA_BTN]
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                <span className="font-mono text-[9px] tracking-[0.16em] text-[#FF0000] uppercase">
                  CURATED DROP
                </span>
                <p className="font-display font-bold text-base text-white leading-tight">
                  Minimalist Everyday Carry
                </p>
                <span className="inline-flex items-center gap-1.5 bg-[#FF0000] text-black font-mono text-[10px] font-bold px-3 py-1.5">
                  SHOP COLLECTION <ArrowUpRight className="w-3 h-3" />
                </span>
              </div>
            )}
          </div>

          <div
            className={`col-span-5 min-h-[104px] flex flex-col items-center justify-center p-3 transition-all duration-300 ${
              isWireframe
                ? "border border-dashed border-white/25"
                : "border border-[#FF0000]/30 bg-gradient-to-br from-[#191214] to-[#0d0d0d]"
            }`}
          >
            {isWireframe ? (
              <>
                <Eye className="w-4 h-4 text-white/35 mb-1" />
                <span className="font-mono text-[9px] text-white/40">
                  [MEDIA_4:3]
                </span>
              </>
            ) : (
              <>
                <span className="font-display font-bold text-xl text-[#FADADD]">
                  +32%
                </span>
                <span className="font-mono text-[9px] text-white/60 mt-0.5 text-center">
                  CHECKOUT CLARITY
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Fidelity Range Slider */}
      <label className="block">
        <span className="flex justify-between font-mono text-[10px] tracking-[0.14em] text-white/70 mb-2">
          <span>WIREFRAME SKETCH</span>
          <span className="text-[#FF0000] font-bold">{fidelity}% FIDELITY</span>
          <span>POLISHED UI</span>
        </span>
        <input
          type="range"
          min="0"
          max="100"
          value={fidelity}
          onChange={(e) => setFidelity(Number(e.target.value))}
          className="w-full accent-[#FF0000] cursor-pointer"
        />
      </label>
    </div>
  );
}

/* -------------------------------------------------------
 * Lab 02: Interactive Responsive Breakpoint Reflow
 * ----------------------------------------------------- */
function ResponsiveLab() {
  const [device, setDevice] = useState("desktop");

  const specs = {
    mobile: { cols: "grid-cols-1", width: "max-w-[210px]", px: "375px", grid: "4-COL" },
    tablet: { cols: "grid-cols-2", width: "max-w-[330px]", px: "768px", grid: "8-COL" },
    desktop: { cols: "grid-cols-3", width: "max-w-full", px: "1280px", grid: "12-COL" },
  };
  const current = specs[device];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF0000] uppercase">
            EXPERIMENT 02 // FLUID GRID SYSTEM
          </p>
          <h3 className="font-display font-bold text-xl text-white mt-0.5">
            Live Breakpoint Layout Reflow
          </h3>
        </div>

        <div className="flex items-center gap-1 bg-[#080808] border border-white/12 p-1">
          {[
            { id: "mobile", Icon: Smartphone, label: "375" },
            { id: "tablet", Icon: Tablet, label: "768" },
            { id: "desktop", Icon: Monitor, label: "1280" },
          ].map(({ id, Icon, label }) => {
            const active = device === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setDevice(id)}
                className={`px-2.5 py-1 flex items-center gap-1.5 font-mono text-[10px] cursor-pointer transition-colors ${
                  active
                    ? "bg-[#FF0000] text-black font-bold"
                    : "text-white/60 hover:text-white"
                }`}
              >
                <Icon className="w-3 h-3" />
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-[#080808] border border-white/12 p-4 sm:p-5 flex flex-col items-center">
        <div className="w-full flex items-center justify-between font-mono text-[10px] text-white/45 mb-3">
          <span>VIEWPORT: {current.px}</span>
          <span className="text-[#FF0000]">{current.grid} GRID</span>
        </div>

        <motion.div
          layout
          transition={{ type: "spring", stiffness: 280, damping: 26 }}
          className={`w-full ${current.width} border border-white/15 bg-[#101010] p-3`}
        >
          <motion.div layout className={`grid ${current.cols} gap-2.5`}>
            {[
              { tag: "NAV", h: "h-14", accent: true },
              { tag: "HERO", h: "h-14", accent: false },
              { tag: "CARDS", h: "h-14", accent: false },
            ].map((block) => (
              <motion.div
                key={block.tag}
                layout
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={`${block.h} border p-2.5 flex flex-col justify-between ${
                  block.accent
                    ? "border-[#FF0000]/60 bg-[#FF0000]/10"
                    : "border-white/12 bg-[#080808]"
                }`}
              >
                <span className="font-mono text-[9px] text-white/50">
                  {block.tag}
                </span>
                <div className="h-1.5 w-2/3 bg-white/15" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      <p className="font-mono text-[11px] text-white/55">
        Click <span className="text-white">375 / 768 / 1280</span> above to watch spatial hierarchy adapt seamlessly across touch and desktop screens.
      </p>
    </div>
  );
}

/* -------------------------------------------------------
 * Lab 03: Live Design Token & E-Commerce Micro-Card Studio
 * ----------------------------------------------------- */
function TokenStudioLab() {
  const [cornerRadius, setCornerRadius] = useState(12);
  const [accentIdx, setAccentIdx] = useState(0);
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToBag, setAddedToBag] = useState(false);

  const accent = ACCENTS[accentIdx];

  const handleAdd = () => {
    setAddedToBag(true);
    setTimeout(() => setAddedToBag(false), 1600);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF0000] uppercase">
            EXPERIMENT 03 // DESIGN TOKENS + REACT
          </p>
          <h3 className="font-display font-bold text-xl text-white mt-0.5">
            Live Component Token Inspector
          </h3>
        </div>

        {/* Accent Token Switcher */}
        <div className="flex items-center gap-1 bg-[#080808] border border-white/12 p-1">
          {ACCENTS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAccentIdx(idx)}
              className={`px-2 py-1 font-mono text-[9px] cursor-pointer transition-colors ${
                accentIdx === idx
                  ? "bg-white/15 text-white font-bold"
                  : "text-white/55 hover:text-white"
              }`}
            >
              <span
                className="inline-block w-2 h-2 rounded-full mr-1 align-middle"
                style={{ backgroundColor: item.hex }}
              />
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center bg-[#080808] border border-white/12 p-4">
        {/* Controls + Live CSS Readout */}
        <div className="sm:col-span-6 space-y-3">
          <label className="block">
            <span className="flex justify-between font-mono text-[10px] text-white/75 mb-1.5">
              <span>CORNER RADIUS</span>
              <span style={{ color: accent.hex }}>{cornerRadius}px</span>
            </span>
            <input
              type="range"
              min="0"
              max="26"
              value={cornerRadius}
              onChange={(e) => setCornerRadius(Number(e.target.value))}
              className="w-full accent-[#FF0000] cursor-pointer"
            />
          </label>

          <pre className="bg-[#0E0E0E] border border-white/10 p-2.5 font-mono text-[10px] text-white/70 leading-relaxed overflow-x-auto">
{`.card-token {
  border-radius: ${cornerRadius}px;
  accent: ${accent.hex};
  state: ${addedToBag ? '"added"' : '"ready"'};
}`}
          </pre>
        </div>

        {/* Interactive Preview Card */}
        <div className="sm:col-span-6 flex justify-center">
          <div
            className="w-full max-w-[230px] bg-[#111111] border border-white/15 p-3.5 transition-all duration-150"
            style={{ borderRadius: `${cornerRadius}px` }}
          >
            <div
              className="h-18 bg-[#181818] border border-white/10 p-2.5 flex items-center justify-between"
              style={{ borderRadius: `${Math.max(cornerRadius - 4, 0)}px` }}
            >
              <span className="font-mono text-[9px] text-[#FADADD]">
                {PROFILE.monogram.toUpperCase()} STUDIO
              </span>
              <motion.button
                type="button"
                aria-label="Toggle Wishlist"
                whileTap={{ scale: 0.85 }}
                onClick={() => setWishlisted((w) => !w)}
                className="w-7 h-7 bg-black border border-white/15 flex items-center justify-center cursor-pointer rounded-full"
              >
                <Heart
                  className={`w-3.5 h-3.5 transition-colors ${
                    wishlisted ? "fill-[#FF0000] text-[#FF0000]" : "text-white"
                  }`}
                />
              </motion.button>
            </div>

            <div className="mt-2.5 flex items-center justify-between">
              <p className="font-display font-bold text-xs text-white">
                Minimal Desk Lamp
              </p>
              <span className="font-mono text-[10px] text-white/75">₹2,499</span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleAdd}
              className="mt-2.5 w-full py-2 px-3 text-[10px] font-mono font-bold tracking-wider uppercase flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              style={{
                borderRadius: `${Math.max(cornerRadius - 6, 0)}px`,
                backgroundColor: addedToBag ? "#FFFFFF" : accent.hex,
                color: accent.textOnBg,
              }}
            >
              {addedToBag ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>ADD TO BAG</span>
                </>
              )}
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
 * Lab 04: Interactive UX Friction Audit (Before / After)
 * ----------------------------------------------------- */
function DesignThinkingLab() {
  const [mode, setMode] = useState("after");
  const isAfter = mode === "after";

  const metrics = isAfter
    ? [
        { label: "FLOW STEPS", val: "2 Steps", pct: 38 },
        { label: "CLARITY SCORE", val: "96%", pct: 96 },
        { label: "TASK TIME", val: "14 sec", pct: 28 },
      ]
    : [
        { label: "FLOW STEPS", val: "6 Steps", pct: 92 },
        { label: "CLARITY SCORE", val: "48%", pct: 48 },
        { label: "TASK TIME", val: "54 sec", pct: 86 },
      ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] tracking-[0.18em] text-[#FF0000] uppercase">
            EXPERIMENT 04 // HEURISTIC COMPARISON
          </p>
          <h3 className="font-display font-bold text-xl text-white mt-0.5">
            Empathy Audit: Before vs. After Redesign
          </h3>
        </div>

        <div className="flex items-center gap-1 bg-[#080808] border border-white/12 p-1">
          <button
            type="button"
            onClick={() => setMode("before")}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer transition-colors ${
              !isAfter
                ? "bg-white text-black font-bold"
                : "text-white/60 hover:text-white"
            }`}
          >
            BEFORE
          </button>
          <button
            type="button"
            onClick={() => setMode("after")}
            className={`px-2.5 py-1 font-mono text-[10px] uppercase cursor-pointer transition-colors ${
              isAfter
                ? "bg-[#FF0000] text-black font-bold"
                : "text-white/60 hover:text-white"
            }`}
          >
            AFTER UX
          </button>
        </div>
      </div>

      <div className="bg-[#080808] border border-white/12 p-4 sm:p-5 space-y-4">
        {metrics.map((m) => (
          <div key={m.label} className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px]">
              <span className="text-white/65">{m.label}</span>
              <span className={isAfter ? "text-[#FADADD] font-bold" : "text-white/75"}>
                {m.val}
              </span>
            </div>
            <div className="h-2 bg-[#161616] overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${m.pct}%` }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                className={`h-full ${
                  isAfter ? "bg-[#FF0000]" : "bg-white/35"
                }`}
              />
            </div>
          </div>
        ))}
      </div>

      <p className="font-mono text-[11px] text-white/55">
        {isAfter
          ? "After research synthesis: trimmed redundant form fields, grouped related CTAs, and surfaced instant validation."
          : "Before UX audit: fragmented navigation, hidden primary actions, and high drop-off during checkout."}
      </p>
    </div>
  );
}

/* -------------------------------------------------------
 * Main / SANDBOX Bento Section
 * ----------------------------------------------------- */
export default function SideQuestsSection() {
  const [activeIdx, setActiveIdx] = useState(2); // Default to live Token Studio so interactivity is visible immediately
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlight = useMotionTemplate`radial-gradient(460px circle at ${mouseX}px ${mouseY}px, rgba(255, 0, 0, 0.11), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section id="side-quests" className="py-20 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="text-center mb-12"
      >
        <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.06em] text-white">
          / SANDBOX
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/60 flex items-center justify-center gap-2 italic font-serif">
          <Sparkles className="w-4 h-4 text-white/70 not-italic" />
          <span>Interactive UI craft lab — select a pillar to test live micro-experiments</span>
        </p>
      </motion.div>

      {/* Premium Interactive Bento Lab */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        onMouseMove={handleMouseMove}
        className="group relative ref-card overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* Cursor Spotlight */}
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />

        {/* Left Column: Interactive Principle Switcher Rail */}
        <div className="relative z-10 min-w-0 lg:col-span-5 border-b lg:border-b-0 lg:border-r border-white/10 p-4 sm:p-6 flex flex-col justify-between bg-[#0B0B0B]/85">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
            <span className="font-mono text-[10px] tracking-[0.2em] text-white/55 uppercase">
              CRAFT MODULES (04)
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-[#FF0000]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FF0000] animate-pulse" />
              INTERACTIVE
            </span>
          </div>

          <div className="space-y-2.5">
            {SANDBOX_MOMENTS.map((moment, idx) => {
              const active = idx === activeIdx;
              const MetaIcon = LAB_META[idx].icon;

              return (
                <motion.button
                  key={moment.tag}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  whileHover={{ x: 4 }}
                  whileTap={{ scale: 0.99 }}
                  className={`relative w-full text-left p-4 border transition-colors cursor-pointer ${
                    active
                      ? "bg-[#121212] border-[#FF0000]/70"
                      : "bg-[#080808]/80 border-white/10 hover:border-white/30"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="sandbox-active-rail"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute left-0 top-0 bottom-0 w-1 bg-[#FF0000]"
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-white/55">
                      0{idx + 1} // {moment.tag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-mono text-[9px] px-2 py-0.5 border ${
                        active
                          ? "border-[#FF0000]/60 text-[#FF0000]"
                          : "border-white/10 text-white/45"
                      }`}
                    >
                      <MetaIcon className="w-2.5 h-2.5" />
                      {LAB_META[idx].label}
                    </span>
                  </div>

                  <p className="font-display text-sm sm:text-base leading-snug text-white/85">
                    <span className={active ? "font-bold text-[#FADADD]" : "font-bold text-[#FF0000]"}>
                      {moment.lead}
                    </span>{" "}
                    {moment.rest}
                  </p>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Live Interactive Canvas */}
        <div className="relative z-10 min-w-0 lg:col-span-7 p-4 sm:p-8 flex flex-col justify-between bg-[#0E0E0E]">
          {/* Studio Top Chrome */}
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] text-white/50">
              <Sliders className="w-3.5 h-3.5 text-[#FF0000]" />
              <span>SOMYA.LAB // STAGE 0{activeIdx + 1}</span>
            </div>

            <div className="flex items-center gap-1.5">
              {SANDBOX_MOMENTS.map((m, i) => (
                <button
                  key={m.tag}
                  type="button"
                  aria-label={`Select lab ${i + 1}`}
                  onClick={() => setActiveIdx(i)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === activeIdx ? "w-6 bg-[#FF0000]" : "w-2 bg-white/20 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIdx}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {activeIdx === 0 && <WireframeLab />}
                {activeIdx === 1 && <ResponsiveLab />}
                {activeIdx === 2 && <TokenStudioLab />}
                {activeIdx === 3 && <DesignThinkingLab />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
