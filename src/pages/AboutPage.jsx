import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroStats } from "@/components/HeroStats";
import { RollingNumber } from "@/components/RollingNumber";
import aboutHero from "@/assets/about-hero.jpg";
import coachMarcus from "@/assets/coach-marcus.jpg";
import coachPriya from "@/assets/coach-priya.jpg";
import coachJames from "@/assets/coach-james.jpg";
const team = [
  {
    name: "Marcus Reed",
    title: "Head Coach",
    specialty: "Strength & Conditioning",
    image: coachMarcus,
  },
  {
    name: "Priya Nair",
    title: "Nutrition Lead",
    specialty: "Sports Nutrition",
    image: coachPriya,
  },
  {
    name: "James Okafor",
    title: "Recovery Specialist",
    specialty: "Mobility & Recovery",
    image: coachJames,
  },
];
const principles = [
  {
    roman: "I",
    title: "Consistency",
    body: "Results come from showing up when you don't want to. We build habits, not motivation spikes.",
  },
  {
    roman: "II",
    title: "Intensity",
    body: "Half-measures produce half-results. Every session is a chance to push past comfortable.",
  },
  {
    roman: "III",
    title: "Community",
    body: "You're not training alone. 47,000 members across 11 countries grind alongside you.",
  },
];
export default function AboutPage() {
  const teamRef = useRef(null);
  const { hash } = useLocation();
  const scrollToTeam = () =>
    teamRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  useEffect(() => {
    if (hash === "#team") {
      // small delay so hero mount completes
      setTimeout(
        () =>
          teamRef.current?.scrollIntoView({
            behavior: "smooth",
          }),
        150,
      );
    }
  }, [hash]);
  return (
    <main className="relative overflow-hidden">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-end lg:items-center overflow-hidden grain-overlay pb-32 lg:pb-0">
        <div className="absolute inset-0">
          <img src={aboutHero} alt="GRIT community" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/55 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
        </div>
        <div className="relative z-10 container mx-auto px-6 lg:px-12 pt-28">
          <div className="max-w-4xl mx-auto lg:mx-0 text-center lg:text-left">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.2,
              }}
            >
              <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 flex items-center justify-center lg:justify-start gap-3">
                <span className="hidden lg:block w-12 h-[2px] bg-primary" />
                About GRIT
              </span>
            </motion.div>
            <motion.h1
              initial={{
                opacity: 0,
                y: 40,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.3,
                duration: 0.8,
              }}
              className="font-display text-[clamp(3rem,10vw,8rem)] leading-[0.85] text-foreground mb-6"
            >
              BORN IN THE
              <br />
              <span className="text-primary text-glow">IRON</span>
            </motion.h1>
            <motion.p
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.5,
              }}
              className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 font-light mb-10"
            >
              Founded by athletes who were tired of shortcuts. Built for people who understand that
              the work is the reward.
            </motion.p>
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.6,
              }}
              className="flex justify-center lg:justify-start"
            >
              <Button variant="outline" size="xl" className="group" onClick={scrollToTeam}>
                Meet The Team
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
        <HeroStats
          stats={[
            {
              value: "47K+",
              label: "Members",
            },
            {
              value: "11",
              label: "Countries",
            },
            {
              value: "94%",
              label: "Commitment",
            },
          ]}
        />
      </section>

      {/* Story */}
      <section className="relative py-16 md:py-24 lg:py-32 grain-overlay">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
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
                Our Story
              </span>
              <h2 className="font-display text-[clamp(2.5rem,5vw,4rem)] text-foreground leading-none mb-8">
                THE ORIGIN
              </h2>
              <div className="space-y-6 text-muted-foreground">
                <p className="text-lg leading-relaxed">
                  GRIT was founded in 2019 by athletes who were tired of the noise. Tired of
                  gimmicks. Tired of shortcuts that lead nowhere.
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
                <p className="leading-relaxed">
                  Today, GRIT operates across 11 countries with over 47,000 active members. Every
                  piece of equipment is tested by coaches. Every program is built on science and
                  sweat. This is what we do.
                </p>
              </div>
            </motion.div>

            {/* Stats Grid */}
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
                  <RollingNumber
                    value={stat.value}
                    className="font-display text-5xl md:text-6xl text-primary text-glow block mb-2 leading-none"
                  />
                  <span className="text-sm text-muted-foreground uppercase tracking-wider">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Three Principles */}
      <section className="relative py-16 md:py-24 lg:py-32 grain-overlay border-t border-border">
        <div className="container mx-auto px-6 lg:px-12">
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
            className="mb-12 lg:mb-16 max-w-3xl mx-auto lg:mx-0 text-center lg:text-left"
          >
            <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
              What We Stand For
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              THREE
              <br />
              <span className="text-primary text-glow">PRINCIPLES</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 md:divide-x divide-border">
            {principles.map((p, i) => (
              <motion.div
                key={p.roman}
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
                  delay: i * 0.15,
                  duration: 0.6,
                }}
                className="px-0 md:px-8 py-8 first:md:pl-0 last:md:pr-0 text-center md:text-left"
              >
                <span className="font-display text-7xl md:text-8xl text-primary block mb-6 leading-none">
                  {p.roman}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-foreground uppercase mb-4">
                  {p.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section
        id="team"
        ref={teamRef}
        className="relative py-16 md:py-24 lg:py-32 bg-secondary grain-overlay scroll-mt-20"
      >
        <div className="container mx-auto px-6 lg:px-12">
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
            className="mb-12 lg:mb-16 text-center lg:text-left"
          >
            <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
              The Team
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              COACHES WHO
              <br />
              <span className="text-muted-foreground">SHOW UP</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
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
                  delay: i * 0.15,
                  duration: 0.6,
                }}
                className="group bg-card border border-border hover:border-primary transition-all duration-300 overflow-hidden"
              >
                <div className="relative aspect-[3/4] overflow-hidden img-grit">
                  <img
                    src={member.image}
                    alt={member.name}
                    loading="lazy"
                    width={512}
                    height={640}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-70" />
                </div>
                <div className="p-6 text-center md:text-left">
                  <h3 className="font-display text-2xl text-foreground">{member.name}</h3>
                  <p className="text-sm text-primary uppercase tracking-wider mt-1">
                    {member.title}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">{member.specialty}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
