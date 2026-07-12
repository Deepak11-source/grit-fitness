import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
const words = ["TRAIN", "•", "SWEAT", "•", "GROW", "•", "REPEAT", "•"];
export function MarqueeSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const xReverse = useTransform(scrollYProgress, [0, 1], ["-25%", "0%"]);
  return (
    <section ref={containerRef} className="py-10 md:py-16 overflow-hidden bg-primary">
      {/* First Marquee */}
      <motion.div
        style={{
          x,
        }}
        className="flex whitespace-nowrap mb-2 md:mb-4"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex">
            {words.map((word, j) => (
              <span
                key={j}
                className="font-display text-[clamp(1.75rem,7vw,6rem)] text-primary-foreground px-4 md:px-8"
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </motion.div>

      {/* Second Marquee (Reverse) */}
      <motion.div
        style={{
          x: xReverse,
        }}
        className="flex whitespace-nowrap"
      >
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex">
            {words.map((word, j) => (
              <span
                key={j}
                className="font-display text-[clamp(1.75rem,7vw,6rem)] text-primary-foreground/20 px-4 md:px-8"
              >
                {word}
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
