import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
const manifesto = [
  {
    word: "WE",
    accent: false,
  },
  {
    word: "DON'T",
    accent: false,
  },
  {
    word: "MAKE",
    accent: false,
  },
  {
    word: "EXCUSES",
    accent: true,
  },
  {
    word: ".",
    accent: false,
  },
  {
    word: "WE",
    accent: false,
  },
  {
    word: "MAKE",
    accent: false,
  },
  {
    word: "PROGRESS",
    accent: true,
  },
  {
    word: ".",
    accent: false,
  },
];
export function ManifestoSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  return (
    <section
      ref={containerRef}
      className="relative py-32 md:py-48 overflow-hidden bg-secondary grain-overlay"
    >
      {/* Background Numbers */}
      <motion.div
        style={{
          y,
        }}
        className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none"
      >
        <span className="font-display text-[40vw] text-foreground">01</span>
      </motion.div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        {/* Section Tag */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="text-sm font-medium text-muted-foreground tracking-widest uppercase">
            Our Philosophy
          </span>
          <span className="flex-1 h-[1px] bg-border" />
        </motion.div>

        {/* Manifesto Text */}
        <div className="flex flex-wrap gap-x-4 md:gap-x-8 gap-y-2 max-w-5xl justify-start">
          {manifesto.map((item, i) => (
            <motion.span
              key={i}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: i * 0.08,
                duration: 0.5,
              }}
              className={`font-display text-[clamp(2.5rem,8vw,7rem)] leading-none ${item.accent ? "text-primary text-glow" : "text-foreground"}`}
            >
              {item.word}
            </motion.span>
          ))}
        </div>

        {/* Bottom Quote */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.6,
          }}
          className="mt-16 md:mt-24 flex items-start gap-4 max-w-2xl text-left"
        >
          <span className="w-12 h-[2px] bg-primary mt-3 shrink-0" />
          <p className="text-lg text-muted-foreground font-light leading-relaxed">
            Every rep, every mile, every drop of sweat is a vote for the person you're becoming.
            We're here to help you earn it.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
