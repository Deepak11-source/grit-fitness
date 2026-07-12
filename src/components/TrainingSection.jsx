import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Zap, Dumbbell, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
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
    description: "Explosive intervals designed to push your limits and maximize calorie burn.",
    image: trainingHiit,
    icon: Zap,
    color: "from-primary to-accent",
  },
  {
    id: 2,
    title: "RAW STRENGTH",
    subtitle: "Power Building",
    duration: "45 min",
    level: "Intermediate",
    description: "Progressive overload training to build functional strength and muscle mass.",
    image: trainingStrength,
    icon: Dumbbell,
    color: "from-grit-steel to-grit-concrete",
  },
  {
    id: 3,
    title: "ACTIVE RECOVERY",
    subtitle: "Mobility & Flow",
    duration: "25 min",
    level: "All Levels",
    description: "Restorative movement patterns to enhance flexibility and prevent injury.",
    image: trainingRecovery,
    icon: Heart,
    color: "from-grit-concrete to-grit-dark",
  },
];
export function TrainingSection() {
  const [activeProgram, setActiveProgram] = useState(0);
  const navigate = useNavigate();
  return (
    <section
      id="training"
      className="relative py-24 md:py-32 bg-secondary grain-overlay overflow-hidden"
    >
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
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
          className="mb-16 text-center lg:text-left"
        >
          <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
            Programs
          </span>
          <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
            TRAINING
            <br />
            <span className="text-muted-foreground">BUILT FOR RESULTS</span>
          </h2>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Program List */}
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

                    <div className="flex-1">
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
                          <Button
                            variant="minimal"
                            size="sm"
                            className="px-0"
                            onClick={() => navigate("/training")}
                          >
                            View Program
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </Button>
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

          {/* Active Program Image */}
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            whileInView={{
              opacity: 1,
              scale: 1,
            }}
            viewport={{
              once: true,
            }}
            className="hidden lg:block relative aspect-[4/5] lg:aspect-auto lg:h-full min-h-[500px] overflow-hidden img-grit"
          >
            {programs.map((program, i) => (
              <motion.img
                key={program.id}
                src={program.image}
                alt={program.title}
                initial={false}
                animate={{
                  opacity: activeProgram === i ? 1 : 0,
                  scale: activeProgram === i ? 1 : 1.1,
                }}
                transition={{
                  duration: 0.6,
                }}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ))}

            {/* Overlay Info */}
            <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background to-transparent">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium uppercase tracking-wider">
                  {programs[activeProgram].level}
                </span>
                <span className="text-sm text-foreground">
                  {programs[activeProgram].duration} per session
                </span>
              </div>
            </div>

            {/* Decorative Corner */}
            <div className="absolute top-8 right-8 w-24 h-24 border-t-2 border-r-2 border-primary opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
