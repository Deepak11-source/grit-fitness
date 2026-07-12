import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Zap, Dumbbell, Heart, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroStats } from "@/components/HeroStats";
import trainingHero from "@/assets/training-hero.jpg";
import athleteTall from "@/assets/training-athlete-tall.jpg";
import trainingHiit from "@/assets/training-hiit.jpg";
import trainingStrength from "@/assets/training-strength.jpg";
import trainingRecovery from "@/assets/training-recovery.jpg";
const programs = [
  {
    id: 1,
    title: "HIIT WARFARE",
    subtitle: "High Intensity",
    duration: "30 min",
    level: "Advanced",
    description:
      "Explosive intervals designed to push your limits and maximize calorie burn. Full-body circuits with minimal rest.",
    icon: Zap,
    image: trainingHiit,
  },
  {
    id: 2,
    title: "RAW STRENGTH",
    subtitle: "Power Building",
    duration: "45 min",
    level: "Intermediate",
    description:
      "Progressive overload training to build functional strength and muscle mass. Compound lifts, heavy loads.",
    icon: Dumbbell,
    image: trainingStrength,
  },
  {
    id: 3,
    title: "ACTIVE RECOVERY",
    subtitle: "Mobility & Flow",
    duration: "25 min",
    level: "All Levels",
    description:
      "Restorative movement patterns to enhance flexibility and prevent injury. Breath-focused, low intensity.",
    icon: Heart,
    image: trainingRecovery,
  },
];
export default function TrainingPage() {
  const [activeProgram, setActiveProgram] = useState(0);
  const [selectedProgram, setSelectedProgram] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);
  const scrollToForm = (programTitle) => {
    if (programTitle) setSelectedProgram(programTitle);
    formRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };
  return (
    <main className="relative overflow-hidden">
      <Navigation />

      {/* Hero — extra bottom padding for breathing room */}
      <section className="relative min-h-[70vh] lg:min-h-screen flex items-end lg:items-center overflow-hidden grain-overlay pb-32 lg:pb-20">
        <div className="absolute inset-0">
          <img
            src={trainingHero}
            alt="GRIT athlete pulling up"
            className="w-full h-full object-cover"
          />
          {/* Lighter, cinematic overlay so the athlete shows through */}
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
                Train With Us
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
              BOOK YOUR
              <br />
              <span className="text-primary text-glow">GYM DEMO</span>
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
              Experience our facilities and meet our coaching team. Your first session is on us.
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
              <Button size="xl" className="group" onClick={() => scrollToForm()}>
                Reserve Your Spot
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
        <HeroStats
          stats={[
            {
              value: "12",
              label: "Coaches",
            },
            {
              value: "30",
              label: "Min Demo",
            },
            {
              value: "100%",
              label: "Free First",
            },
          ]}
        />
      </section>

      {/* Programs Preview */}
      <section className="relative bg-secondary grain-overlay overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left — Program list */}
          <div className="px-6 lg:px-12 py-16 md:py-24 lg:py-32 lg:pl-[max(1.5rem,calc((100vw-1280px)/2+3rem))]">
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
                Programs
              </span>
              <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
                CHOOSE YOUR
                <br />
                <span className="text-muted-foreground">PATH</span>
              </h2>
            </motion.div>

            <div className="space-y-4">
              {programs.map((program, i) => {
                const Icon = program.icon;
                const isActive = activeProgram === i;
                return (
                  <motion.div
                    key={program.id}
                    initial={{
                      opacity: 0,
                      x: -20,
                    }}
                    whileInView={{
                      opacity: 1,
                      x: 0,
                    }}
                    viewport={{
                      once: true,
                    }}
                    transition={{
                      delay: i * 0.1,
                    }}
                    onClick={() => setActiveProgram(i)}
                    className={`group cursor-pointer p-6 md:p-8 border-l-2 transition-all duration-300 ${isActive ? "border-primary bg-card" : "border-transparent hover:border-muted-foreground hover:bg-card/50"}`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`p-3 transition-colors ${isActive ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-2">
                          <span className="text-xs text-muted-foreground uppercase tracking-wider">
                            {program.subtitle}
                          </span>
                          <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                          <span className="text-xs text-muted-foreground flex items-center gap-1 whitespace-nowrap">
                            <Clock className="w-3 h-3" />
                            {program.duration}
                          </span>
                        </div>
                        <h3
                          className={`font-display text-2xl md:text-3xl transition-colors ${isActive ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}
                        >
                          {program.title}
                        </h3>
                        {isActive && (
                          <motion.div
                            initial={{
                              opacity: 0,
                              height: 0,
                            }}
                            animate={{
                              opacity: 1,
                              height: "auto",
                            }}
                            className="mt-4 overflow-hidden"
                          >
                            {/* Inline image — mobile only */}
                            <div className="lg:hidden relative aspect-[4/5] mb-4 overflow-hidden img-grit">
                              <img
                                src={program.image}
                                alt={program.title}
                                className="absolute inset-0 w-full h-full object-cover"
                              />
                              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background to-transparent">
                                <div className="flex items-center gap-3 flex-wrap">
                                  <span className="px-2 py-1 bg-primary text-primary-foreground text-[10px] font-medium uppercase tracking-wider">
                                    {program.level}
                                  </span>
                                  <span className="text-xs text-foreground">
                                    {program.duration} per session
                                  </span>
                                </div>
                              </div>
                              <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-primary opacity-50" />
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">
                              {program.description}
                            </p>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                scrollToForm(program.title);
                              }}
                              className="text-sm font-medium text-foreground uppercase tracking-wider flex items-center gap-2 hover:text-primary transition-colors"
                            >
                              Select This Program
                              <ArrowRight className="w-4 h-4" />
                            </button>
                          </motion.div>
                        )}
                      </div>
                      <span
                        className={`font-display text-4xl transition-colors ${isActive ? "text-primary" : "text-muted"}`}
                      >
                        0{i + 1}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right — Full-bleed athlete image */}
          <div className="hidden lg:block relative min-h-[500px] lg:min-h-[800px] overflow-hidden img-grit">
            <img
              src={athleteTall}
              alt="GRIT athlete training"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section ref={formRef} className="relative py-24 md:py-32 grain-overlay">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-2xl mx-auto">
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
              className="mb-12 text-center"
            >
              <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
                Book Your Demo
              </span>
              <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
                RESERVE YOUR
                <br />
                <span className="text-muted-foreground">SPOT</span>
              </h2>
            </motion.div>

            {submitted ? (
              <motion.div
                initial={{
                  opacity: 0,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                className="text-center p-12 bg-card border border-border"
              >
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-6" />
                <h3 className="font-display text-3xl text-foreground mb-4">
                  YOUR SPOT IS RESERVED
                </h3>
                <p className="text-muted-foreground">We'll confirm within 24 hours.</p>
              </motion.div>
            ) : (
              <motion.form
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
                onSubmit={handleSubmit}
                className="p-8 md:p-12 bg-card border border-border space-y-6"
              >
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                    Full Name
                  </label>
                  <Input
                    required
                    placeholder="Your full name"
                    className="bg-background border-border rounded-none text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Email Address
                    </label>
                    <Input
                      required
                      type="email"
                      placeholder="you@email.com"
                      className="bg-background border-border rounded-none text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="bg-background border-border rounded-none text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Preferred Date
                    </label>
                    <Input
                      required
                      type="date"
                      className="bg-background border-border rounded-none text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Preferred Program
                    </label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="flex h-10 w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                    >
                      <option value="">Select a program</option>
                      <option value="HIIT WARFARE">HIIT Warfare</option>
                      <option value="RAW STRENGTH">Raw Strength</option>
                      <option value="ACTIVE RECOVERY">Active Recovery</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                    Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Any special requests or questions..."
                    className="flex w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)] resize-none"
                  />
                </div>
                <Button type="submit" size="xl" className="w-full md:w-auto group">
                  Book My Demo
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
