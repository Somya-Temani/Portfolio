import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Layers, Lightbulb, Target, Workflow } from "lucide-react";

const TABS = [
  { id: "problem", label: "Problem & Research", icon: Target },
  { id: "wireframes", label: "Architecture & Flow", icon: Workflow },
  { id: "system", label: "Visual System", icon: Layers },
  { id: "impact", label: "Impact & Proof", icon: Lightbulb },
];

export default function CaseStudyModal({ project, onClose }) {
  const [activeTab, setActiveTab] = useState("problem");

  useEffect(() => {
    setActiveTab("problem");
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`${project.title} Case Study`}
            className="w-full max-w-4xl max-h-[90dvh] overflow-y-auto bg-[#0D0D0D] border border-white/15 shadow-2xl rounded-2xl sm:rounded-[28px]"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 bg-[#080808]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-4 flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="font-mono text-[11px] font-medium px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[#DAC5A7]">
                  {project.category}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                  {project.title}
                </h3>
                <span className="font-mono text-xs text-[#85EE00] hidden sm:inline">
                  • {project.year}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Case Study"
                className="w-9 h-9 rounded-full bg-[#050505] border border-white/15 text-white flex items-center justify-center cursor-pointer hover:bg-[#85EE00] hover:text-[#050505] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <p className="font-display font-bold text-2xl sm:text-3xl leading-snug text-white">
                {project.subtitle}
              </p>
              <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                {project.summary}
              </p>

              {/* Metadata */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#050505] border border-white/10 rounded-2xl p-3.5">
                  <span className="font-mono text-[10px] uppercase text-[#DAC5A7]">Role</span>
                  <p className="font-semibold text-sm mt-1 text-white">{project.role}</p>
                </div>
                <div className="bg-[#050505] border border-white/10 rounded-2xl p-3.5">
                  <span className="font-mono text-[10px] uppercase text-[#DAC5A7]">Timeline</span>
                  <p className="font-semibold text-sm mt-1 text-white">{project.timeline}</p>
                </div>
                <div className="bg-[#050505] border border-white/10 rounded-2xl p-3.5">
                  <span className="font-mono text-[10px] uppercase text-[#DAC5A7]">Team</span>
                  <p className="font-semibold text-sm mt-1 text-white">{project.team}</p>
                </div>
                <div className="bg-[#050505] border border-white/10 rounded-2xl p-3.5">
                  <span className="font-mono text-[10px] uppercase text-[#DAC5A7]">Tools</span>
                  <p className="font-semibold text-xs mt-1 text-white">
                    {project.tools.join(", ")}
                  </p>
                </div>
              </div>

              {/* Showcase Cover Image */}
              {project.image && (
                <div className="mt-6 border border-white/10 overflow-hidden bg-[#080808] max-h-72">
                  <img
                    src={project.image}
                    alt={`${project.title} Preview`}
                    className="w-full h-64 sm:h-72 object-cover"
                  />
                </div>
              )}

              {/* Process Tabs */}
              <div className="mt-8">
                <div className="flex flex-wrap gap-2 mb-5">
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-4 py-2 rounded-full text-xs font-medium border flex items-center gap-2 transition-colors cursor-pointer ${
                          active
                            ? "bg-[#85EE00] text-[#050505] border-[#85EE00] font-semibold"
                            : "bg-[#050505] text-white/80 border-white/12 hover:border-[#DAC5A7]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Tab Panel */}
                <div className="bg-[#050505] border border-white/10 rounded-3xl p-5 sm:p-7">
                  {activeTab === "problem" && (
                    <div className="space-y-5">
                      <div>
                        <h4 className="font-display font-bold text-lg mb-2 text-white">
                          The Problem
                        </h4>
                        <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-lg mb-3 text-white">
                          Key Research Insights
                        </h4>
                        <ul className="space-y-2.5">
                          {project.insights.map((insight, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm sm:text-base bg-[#0D0D0D] border border-white/10 rounded-2xl p-3.5 text-white/90"
                            >
                              <CheckCircle2 className="w-5 h-5 shrink-0 text-[#85EE00] mt-0.5" />
                              <span>{insight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === "wireframes" && (
                    <div>
                      <h4 className="font-display font-bold text-lg mb-4 text-white">
                        Core User Flow &amp; Architecture
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        {project.wireframeSteps.map((wf) => (
                          <div
                            key={wf.step}
                            className="p-4 rounded-2xl border border-white/10 bg-[#0D0D0D]"
                          >
                            <span className="inline-block font-mono text-xs font-semibold px-2.5 py-0.5 rounded-full mb-2 bg-[#DAC5A7]/15 text-[#DAC5A7] border border-[#DAC5A7]/30">
                              {wf.step}
                            </span>
                            <p className="text-sm text-white/80 leading-relaxed">
                              {wf.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "system" && (
                    <div>
                      <h4 className="font-display font-bold text-lg mb-3 text-white">
                        Visual Direction &amp; System Tokens
                      </h4>
                      <p className="text-sm sm:text-base text-white/75 leading-relaxed mb-5">
                        {project.visualSystem}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <div className="flex items-center gap-2 bg-[#0D0D0D] border border-white/10 rounded-2xl px-4 py-2.5">
                          <span
                            className="w-5 h-5 rounded-full border border-white/25"
                            style={{ backgroundColor: project.cardTint }}
                          />
                          <span className="font-mono text-xs text-white">
                            Surface: {project.cardTint}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 bg-[#0D0D0D] border border-white/10 rounded-2xl px-4 py-2.5">
                          <span
                            className="w-5 h-5 rounded-full border border-white/25"
                            style={{ backgroundColor: project.accent }}
                          />
                          <span className="font-mono text-xs text-white">
                            Accent: {project.accent}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "impact" && (
                    <div>
                      <h4 className="font-display font-bold text-lg mb-4 text-white">
                        Shipped Impact &amp; Proof
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {project.impact.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-2xl border border-white/15 p-5 text-center bg-[#0D0D0D]"
                          >
                            <p
                              className="font-display font-bold text-2xl sm:text-3xl"
                              style={{ color: project.accent }}
                            >
                              {item.metric}
                            </p>
                            <p className="text-xs font-medium text-white/75 mt-2">
                              {item.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
