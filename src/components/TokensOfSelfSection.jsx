import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const TILES = [
  {
    src: "/images/tokens/token-1.jpg",
    alt: "Striped woven pocket with sunglasses enamel pin",
    pos: "top-[2%] left-[2%] sm:left-[7%]",
    fromX: 200,
    fromY: 140,
    fromRotate: -24,
    toRotate: -4,
    start: 0.05,
    end: 0.55,
  },
  {
    src: "/images/tokens/token-2.jpg",
    alt: "Blue denim pocket with silver star pin",
    pos: "top-[2%] right-[2%] sm:right-[7%]",
    fromX: -200,
    fromY: 140,
    fromRotate: 24,
    toRotate: 4,
    start: 0.1,
    end: 0.6,
  },
  {
    src: "/images/tokens/token-3.jpg",
    alt: "Linen pocket with miniature camera pin",
    pos: "top-[36%] left-[0%] sm:left-[1%]",
    fromX: 240,
    fromY: 0,
    fromRotate: -16,
    toRotate: -3,
    start: 0.16,
    end: 0.68,
  },
  {
    src: "/images/tokens/token-4.jpg",
    alt: "Plaid flannel pocket with ladybug pin",
    pos: "top-[36%] right-[0%] sm:right-[1%]",
    fromX: -240,
    fromY: 0,
    fromRotate: 16,
    toRotate: 4,
    start: 0.22,
    end: 0.74,
  },
  {
    src: "/images/tokens/token-5.jpg",
    alt: "Olive twill pocket with yellow smiley pin",
    pos: "bottom-[2%] left-[4%] sm:left-[10%]",
    fromX: 180,
    fromY: -140,
    fromRotate: 20,
    toRotate: 3,
    start: 0.28,
    end: 0.8,
  },
  {
    src: "/images/tokens/token-6.jpg",
    alt: "Charcoal corduroy pocket with crescent pin",
    pos: "bottom-[2%] right-[4%] sm:right-[10%]",
    fromX: -180,
    fromY: -140,
    fromRotate: -20,
    toRotate: -4,
    start: 0.34,
    end: 0.86,
  },
];

function ScrollTokenTile({ tile, progress }) {
  const scale = useTransform(progress, [tile.start, tile.end], [0.42, 1]);
  const x = useTransform(progress, [tile.start, tile.end], [tile.fromX, 0]);
  const y = useTransform(progress, [tile.start, tile.end], [tile.fromY, 0]);
  const rotate = useTransform(progress, [tile.start, tile.end], [tile.fromRotate, tile.toRotate]);

  return (
    <motion.div
      style={{ scale, x, y, rotate }}
      className={`absolute ${tile.pos} w-32 h-32 sm:w-48 sm:h-48 lg:w-56 lg:h-56 border border-white/15 overflow-hidden shadow-2xl bg-[#141414]`}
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
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const titleScale = useTransform(scrollYProgress, [0, 0.35, 1], [0.92, 1, 1.04]);

  return (
    <section
      ref={ref}
      id="tokens-of-self"
      className="relative h-[185vh] max-w-6xl mx-auto px-4 sm:px-6"
    >
      {/* Sticky Stage: tiles stay 100% visible (no opacity:0, no clipping) while fanning out on scroll */}
      <div className="sticky top-16 h-[86vh] flex items-center justify-center">
        {TILES.map((tile) => (
          <ScrollTokenTile key={tile.src} tile={tile} progress={scrollYProgress} />
        ))}

        {/* Centered Editorial Title */}
        <motion.div
          style={{ scale: titleScale }}
          className="relative z-20 text-center bg-[#080808]/90 backdrop-blur-sm px-8 py-6 border border-white/10 shadow-2xl"
        >
          <p className="font-serif italic text-xs sm:text-base text-white/75 mb-2">
            what I carry beyond the grid
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white leading-[0.95]">
            Tokens
            <br />
            <span className="font-light text-white/85">of</span> Taste
          </h2>
        </motion.div>
      </div>
    </section>
  );
}
