import { useState } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, Clapperboard } from "lucide-react";
import { CASE_STUDIES } from "../data/portfolioData";

const FILTERS = [
  "ALL",
  "E-COMMERCE UI/UX",
  "UI/UX + FRONTEND",
  "SPATIAL INTERACTIONS",
  "WEB APP • HTML/CSS/JS",
];

function ShowcaseCard({ project, idx, onSelectCase }) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const restingRotate = idx % 2 === 0 ? -1.25 : 1.25;

  const spotlight = useMotionTemplate`radial-gradient(360px circle at ${mouseX}px ${mouseY}px, rgba(255, 0, 0, 0.14), transparent 72%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: restingRotate }}
      whileHover={{
        y: -12,
        rotate: 0,
        scale: 1.02,
        transition: { type: "spring", stiffness: 320, damping: 24 },
      }}
      whileTap={{ scale: 0.99 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: idx * 0.05 }}
      onMouseMove={handleMouseMove}
      onClick={() => onSelectCase(project)}
      className="group relative ref-card overflow-hidden flex flex-col cursor-pointer transition-[border-color,box-shadow] duration-300 hover:border-[#FF0000]/65 hover:shadow-[0_26px_60px_rgba(255,0,0,0.16)] max-sm:!transform-none"
    >
      {/* Dynamic Cursor-Following Spotlight Overlay */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Studio Device Mockup Visual */}
      <div className="relative h-52 sm:h-72 lg:h-76 border-b border-white/10 overflow-hidden bg-[#0E0E0E]">
        <img
          src={project.image}
          alt={`${project.title} UI/UX Showcase`}
          className="w-full h-full object-cover grayscale-[18%] group-hover:grayscale-0 group-hover:scale-[1.08] transition-all duration-700 ease-out"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-black/30" />

        {/* Sweeping Light Sheen on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/12 to-transparent skew-x-[-20deg]"
        />

        {/* Animated Studio Frame Corner Brackets */}
        <span className="pointer-events-none absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-[#FF0000] opacity-0 -translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
        <span className="pointer-events-none absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-[#FF0000] opacity-0 translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
        <span className="pointer-events-none absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-[#FF0000] opacity-0 -translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
        <span className="pointer-events-none absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-[#FF0000] opacity-0 translate-x-1 translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />

        {/* Top Overlay Tags */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-10">
          <span className="font-mono text-[10px] tracking-[0.18em] px-2.5 py-1 bg-black/75 backdrop-blur-sm border border-white/15 group-hover:border-[#FF0000]/50 text-white/90 transition-colors">
            0{idx + 1} // {project.year}
          </span>
          <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.14em] px-2 sm:px-2.5 py-1 bg-[#FF0000] text-black font-bold opacity-100 sm:opacity-0 sm:-translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300">
            OPEN CASE STUDY ↗
          </span>
        </div>
      </div>

      {/* Editorial Card Footer */}
      <div className="relative z-10 p-4 sm:p-7 flex-1 flex flex-col justify-between bg-[#0D0D0D]">
        <div>
          <div className="flex items-start justify-between gap-3 sm:gap-4">
            <div className="min-w-0">
              <span className="font-mono text-[10px] tracking-[0.18em] text-[#FF0000] uppercase font-semibold">
                {project.category}
              </span>
              <h3 className="font-display font-bold text-xl sm:text-3xl tracking-tight text-white group-hover:text-[#FADADD] group-hover:translate-x-1 transition-all duration-300 mt-1">
                {project.title}
              </h3>
            </div>

            <span className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 border border-white/15 bg-[#080808] group-hover:bg-[#FF0000] group-hover:border-[#FF0000] group-hover:text-black text-white flex items-center justify-center transition-all duration-300 group-hover:scale-110">
              <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="text-xs sm:text-sm text-white/75 mt-1.5 font-medium">
            {project.subtitle}
          </p>
          <p className="text-xs sm:text-sm text-white/55 group-hover:text-white/75 transition-colors mt-2 leading-relaxed">
            {project.summary}
          </p>
        </div>

        {/* Compact Outcome Strip */}
        <div className="mt-4 sm:mt-5 pt-4 border-t border-white/10 group-hover:border-[#FF0000]/30 transition-colors grid grid-cols-3 gap-1.5 sm:gap-2">
          {project.impact.map((item) => (
            <div
              key={item.label}
              className="bg-[#080808] border border-white/10 group-hover:border-white/25 px-1.5 sm:px-2.5 py-2 text-center transition-all duration-300 group-hover:-translate-y-0.5 min-w-0"
            >
              <p className="font-display font-bold text-xs sm:text-sm text-white">
                {item.metric}
              </p>
              <p className="font-mono text-[9px] text-white/55 mt-0.5 truncate">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function WorkSection({ onSelectCase }) {
  const [activeFilter, setActiveFilter] = useState("ALL");

  const visibleProjects =
    activeFilter === "ALL"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((p) => p.category === activeFilter);

  return (
    <section id="selected-work" className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
      {/* Centered / SHOWCASE Header */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        className="text-center mb-10"
      >
        <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[0.06em] text-white">
          / SHOWCASE
        </h2>
        <p className="mt-3 text-sm sm:text-base text-white/60 flex items-center justify-center gap-2 font-serif italic">
          <Clapperboard className="w-4 h-4 text-white/70 not-italic" />
          <span>A few of my well curated &amp; narrated stories presented through projects</span>
        </p>

        {/* Clean Filter Strip */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((cat) => {
            const active = activeFilter === cat;
            return (
              <motion.button
                key={cat}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setActiveFilter(cat)}
                className={`px-3.5 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#FF0000] text-black border-[#FF0000] font-bold"
                    : "bg-[#111111] text-white/70 border-white/12 hover:border-white/40 hover:text-white"
                }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Large Studio Mockup Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
        {visibleProjects.map((project, idx) => (
          <ShowcaseCard
            key={project.id}
            project={project}
            idx={idx}
            onSelectCase={onSelectCase}
          />
        ))}
      </div>
    </section>
  );
}
