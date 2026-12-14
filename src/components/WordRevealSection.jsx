import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em]">
      {children}
    </motion.span>
  );
}

export default function WordRevealSection({
  text,
  leftMeta,
  centerMeta,
  rightMeta,
  centered = false,
  id,
}) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.25", "end 0.85"],
  });

  // Damped spring smooths out mouse-wheel notches so the word reveal glides slowly
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 95,
    damping: 26,
    restDelta: 0.001,
  });

  const words = text.split(" ");

  return (
    <section
      ref={containerRef}
      id={id}
      className="relative h-[155vh] sm:h-[185vh] lg:h-[195vh] max-w-5xl mx-auto px-4 sm:px-6"
    >
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center py-8 sm:py-12">
        {(leftMeta || centerMeta || rightMeta) && (
          <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-6 sm:mb-10 font-mono text-[10px] sm:text-[11px] text-white/55">
            <span>{leftMeta}</span>
            <span>{centerMeta}</span>
            <span>{rightMeta}</span>
          </div>
        )}

        <p
          className={`font-display font-medium text-[26px] sm:text-5xl lg:text-[54px] leading-[1.18] sm:leading-[1.15] tracking-tight text-white ${
            centered ? "text-center max-w-4xl mx-auto" : "text-left"
          }`}
        >
          {words.map((word, idx) => {
            const start = (idx / words.length) * 0.88;
            const end = Math.min(start + 1.8 / words.length, 0.96);
            return (
              <Word key={`${word}-${idx}`} progress={smoothProgress} range={[start, end]}>
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
}
