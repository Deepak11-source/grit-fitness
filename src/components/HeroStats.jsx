import { motion } from "framer-motion";
import { RollingNumber } from "@/components/RollingNumber";
const defaultStats = [
  {
    value: "15K+",
    label: "Athletes",
  },
  {
    value: "200+",
    label: "Programs",
  },
  {
    value: "98%",
    label: "Results",
  },
];
/**
 * Renders hero stats two ways:
 * - Desktop (lg+): vertical stack pinned to the right of the hero.
 * - Mobile/tablet: horizontal bar pinned to the bottom of the hero, inside the section padding.
 */
export function HeroStats({ stats = defaultStats }) {
  return (
    <>
      {/* Desktop — vertical right stack */}
      <div className="hidden lg:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col gap-10 text-right z-10">
        {stats.map((stat, i) => (
          <motion.div
            key={`d-${stat.label}`}
            initial={{
              opacity: 0,
              x: 20,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.8 + i * 0.1,
            }}
          >
            <RollingNumber
              value={stat.value}
              className="font-display text-4xl text-foreground block leading-none"
            />
            <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
              {stat.label}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mobile / Tablet — bottom horizontal bar */}
      <div className="lg:hidden absolute bottom-6 left-0 right-0 px-6 z-10">
        <div className="flex justify-center items-end gap-6 sm:gap-10 pt-4 border-t border-border/40">
          {stats.map((stat, i) => (
            <motion.div
              key={`m-${stat.label}`}
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.8 + i * 0.1,
              }}
              className="text-center"
            >
              <RollingNumber
                value={stat.value}
                className="font-display text-2xl sm:text-3xl text-foreground block leading-none"
              />
              <div className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
