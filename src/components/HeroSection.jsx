import { motion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { HeroStats } from "@/components/HeroStats";
import heroImage from "@/assets/hero-athlete.jpg";
export function HeroSection() {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-end lg:items-center justify-center overflow-hidden grain-overlay pb-32 lg:pb-0">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Intense athlete workout"
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 lg:px-12 xl:px-16 2xl:px-24 pt-20 xl:pt-28 2xl:pt-32">
        <div className="max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto lg:mx-0 text-center lg:text-left">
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
            className="flex items-center justify-center lg:justify-start gap-3 mb-8"
          >
            <span className="hidden lg:block w-12 h-[2px] bg-primary" />
            <span className="text-sm font-medium text-primary tracking-widest uppercase">
              Train Different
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
            className="font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.85] text-foreground mb-6"
          >
            SWEAT
            <br />
            <span className="text-primary text-glow">IS EARNED</span>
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
            className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 mb-10 font-light"
          >
            Raw training programs, premium equipment, and expert coaching. No shortcuts. Just grit.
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
            className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
          >
            <Button size="xl" className="group" onClick={() => navigate("/training")}>
              Start Training
              <ArrowDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="group"
              onClick={() => navigate("/about")}
            >
              Our Story
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator — desktop only (mobile shows stats bar instead) */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          delay: 1,
        }}
        className="hidden lg:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3"
      >
        <span className="text-xs text-muted-foreground uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{
            y: [0, 8, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"
        />
      </motion.div>

      {/* Side Stats */}
      <HeroStats />
    </section>
  );
}
