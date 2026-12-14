import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TILES = [
  {
    src: "/images/tokens/token-1.jpg",
    alt: "Dot-grid UI wireframe sketchbook and brushed metal pen",
    pos: "top-[4%] left-[2%] sm:top-[2%] sm:left-[7%]",
    fromX: 200,
    fromY: 140,
    fromRotate: -24,
    toRotate: -4,
    start: 0.05,
    end: 0.55,
  },
  {
    src: "/images/tokens/token-2.jpg",
    alt: "Digital design stylus resting on minimal tablet grid",
    pos: "top-[4%] right-[2%] sm:top-[2%] sm:right-[7%]",
    fromX: -200,
    fromY: 140,
    fromRotate: 24,
    toRotate: 4,
    start: 0.1,
    end: 0.6,
  },
  {
    src: "/images/tokens/token-3.jpg",
    alt: "Obsidian, blush pink, and crimson editorial color swatches",
    pos: "top-[38%] left-[1%] sm:top-[36%] sm:left-[1%]",
    fromX: 240,
    fromY: 0,
    fromRotate: -16,
    toRotate: -3,
    start: 0.16,
    end: 0.68,
  },
  {
    src: "/images/tokens/token-4.jpg",
    alt: "Handcrafted charcoal ceramic cup of chai with brass spoon",
    pos: "top-[38%] right-[1%] sm:top-[36%] sm:right-[1%]",
    fromX: -240,
    fromY: 0,
    fromRotate: 16,
    toRotate: 4,
    start: 0.22,
    end: 0.74,
  },
  {
    src: "/images/tokens/token-5.jpg",
    alt: "Anodized mechanical keycaps with crimson key and aluminum dial",
    pos: "bottom-[4%] left-[3%] sm:bottom-[2%] sm:left-[10%]",
    fromX: 180,
    fromY: -140,
    fromRotate: 20,
    toRotate: 3,
    start: 0.28,
    end: 0.8,
  },
  {
    src: "/images/tokens/token-6.jpg",
    alt: "Classic silver and black 35mm analog lens on charcoal felt",
    pos: "bottom-[4%] right-[3%] sm:bottom-[2%] sm:right-[10%]",
    fromX: -180,
    fromY: -140,
    fromRotate: -20,
    toRotate: -4,
    start: 0.34,
    end: 0.86,
  },
];

function ScrollTokenTile({ tile, progress, isCompact }) {
  const spreadFactor = isCompact ? 0.42 : 1;
  const scale = useTransform(progress, [tile.start, tile.end], [0.42, 1]);
  const x = useTransform(progress, [tile.start, tile.end], [tile.fromX * spreadFactor, 0]);
  const y = useTransform(progress, [tile.start, tile.end], [tile.fromY * spreadFactor, 0]);
  const rotate = useTransform(progress, [tile.start, tile.end], [tile.fromRotate, tile.toRotate]);

  return (
    <motion.div
      style={{ scale, x, y, rotate }}
      className={`absolute ${tile.pos} w-24 h-24 sm:w-44 sm:h-44 lg:w-56 lg:h-56 border border-white/15 overflow-hidden shadow-2xl bg-[#141414]`}
    >
      <img
        src={tile.src}
        alt={tile.alt}
        className="w-full h-full object-cover"
      />
    </motion.div>
  );
}

export default function TokensOfSelfSection() {
  const [isCompact, setIsCompact] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.92, 1, 1.04]);

  return (
    <section
      ref={ref}
      id="tokens-of-self"
      className="relative h-[160vh] sm:h-[185vh] max-w-6xl mx-auto px-4 sm:px-6"
    >
      {/* Sticky Stage: tiles stay 100% visible while fanning out cleanly on all screen widths */}
      <div className="sticky top-14 sm:top-16 h-[82svh] sm:h-[86svh] overflow-x-clip flex items-center justify-center">
        {TILES.map((tile) => (
          <ScrollTokenTile
            key={tile.src}
            tile={tile}
            progress={scrollYProgress}
            isCompact={isCompact}
          />
        ))}

        {/* Centered Editorial Title */}
        <motion.div
          style={{ scale: titleScale }}
          className="relative z-20 text-center bg-[#080808]/92 backdrop-blur-sm px-5 py-4 sm:px-8 sm:py-6 border border-white/10 shadow-2xl max-w-[230px] sm:max-w-none"
        >
          <p className="font-serif italic text-[11px] sm:text-base text-white/75 mb-1.5 sm:mb-2">
            what I carry beyond the grid
          </p>
          <h2 className="font-display font-bold text-3xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95]">
            Tokens
            <br />
            <span className="font-light text-white/85">of</span> Taste
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
