import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { RollingNumber } from "@/components/RollingNumber";
import { useNavigate } from "react-router-dom";
export function AboutSection() {
  const navigate = useNavigate();
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-secondary grain-overlay overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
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
              duration: 0.8,
            }}
            className="text-center lg:text-left"
          >
            <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
              About GRIT
            </span>
            <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-foreground leading-none mb-8">
              BORN IN THE
              <br />
              <span className="text-primary">IRON</span>
            </h2>

            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-relaxed">
                GRIT was founded in 2019 by athletes who were tired of the noise. Tired of gimmicks.
                Tired of shortcuts that lead nowhere.
              </p>
              <p className="leading-relaxed">
                We believe in the fundamentals: consistent effort, progressive overload, and the
                mental fortitude to show up when motivation fails. Our equipment is built to last.
                Our programs are designed by coaches who've been in the trenches. Our community is
                made up of people who understand that the work is the reward.
              </p>
              <p className="leading-relaxed">
                This isn't about aesthetics. It's about becoming capable. Resilient. Unbreakable.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button size="lg" onClick={() => navigate("/about")}>
                Our Story
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate("/about#team")}>
                Meet the Team
              </Button>
            </div>
          </motion.div>

          {/* Right Stats */}
          <motion.div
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
              delay: 0.2,
              duration: 0.8,
            }}
            className="grid grid-cols-2 gap-6"
          >
            {[
              {
                value: "2019",
                label: "Founded",
              },
              {
                value: "47K+",
                label: "Active Members",
              },
              {
                value: "11",
                label: "Countries",
              },
              {
                value: "94%",
                label: "Commitment",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                whileInView={{
                  opacity: 1,
                  scale: 1,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.3 + i * 0.1,
                }}
                className={`p-6 md:p-8 ${i % 2 === 0 ? "bg-card" : "bg-muted"} border border-border overflow-hidden text-center lg:text-left`}
              >
                <RollingNumber value={stat.value} className="stat-number block mb-2" />
                <span className="text-sm text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-20 right-0 w-1/3 h-1/2 border-l border-t border-border opacity-30 pointer-events-none" />
    </section>
  );
}
