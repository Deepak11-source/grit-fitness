import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroStats } from "@/components/HeroStats";
import lessonsHero from "@/assets/lessons-hero.jpg";
import lessonForm from "@/assets/lesson-form.jpg";
import lessonNutrition from "@/assets/lesson-nutrition.jpg";
import lessonLive from "@/assets/lesson-live.jpg";
const lessons = [
  {
    id: 1,
    title: "Fundamentals of Form",
    type: "Video Course",
    tag: "Popular",
    image: lessonForm,
    schedule: "12 Episodes",
    description:
      "Build the foundation with expert-guided video instruction. Master form before you add weight.",
  },
  {
    id: 2,
    title: "Nutrition Masterclass",
    type: "Guide",
    tag: "New",
    image: lessonNutrition,
    schedule: "8 Chapters",
    description:
      "Fuel your performance with evidence-based nutrition coaching. Practical, no-fluff guidance.",
  },
  {
    id: 3,
    title: "Live Coaching Sessions",
    type: "Weekly Live",
    tag: "Members Only",
    image: lessonLive,
    schedule: "Every Thursday",
    description:
      "Real-time coaching with certified trainers via Zoom. Ask questions, get corrections, see results.",
  },
];
const inputCls =
  "bg-background border-border rounded-none text-foreground focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary focus-visible:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]";
const steps = [
  {
    num: "01",
    title: "Pick Your Session",
    body: "Choose from Thursday group sessions or book a 1-on-1 slot with a GRIT coach.",
  },
  {
    num: "02",
    title: "Get Your Zoom Link",
    body: "Confirmation email with your unique session link arrives within minutes.",
  },
  {
    num: "03",
    title: "Show Up and Work",
    body: "Join live, follow the program, get real-time corrections from a coach.",
  },
];
const lessonOptions = lessons.map((l) => l.title);
export default function LessonsPage() {
  const cardsRef = useRef(null);
  const formRef = useRef(null);
  const [selectedLesson, setSelectedLesson] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const scrollToCards = () =>
    cardsRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  const scrollToForm = (lessonTitle) => {
    if (lessonTitle) setSelectedLesson(lessonTitle);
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

      {/* Hero — full viewport */}
      <section className="relative min-h-[70vh] lg:min-h-screen flex items-end lg:items-center overflow-hidden grain-overlay pb-32 lg:pb-0">
        <div className="absolute inset-0">
          <img
            src={lessonsHero}
            alt="Online coaching session"
            className="w-full h-full object-cover"
          />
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
                Online Coaching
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
              KNOWLEDGE
              <br />
              <span className="text-muted-foreground">IS POWER</span>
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
              Live expert-led sessions delivered via Zoom. Technique, nutrition, mindset, and
              recovery — all from anywhere.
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
              <Button variant="outline" size="xl" className="group" onClick={scrollToCards}>
                Browse Sessions
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
        <HeroStats
          stats={[
            {
              value: "50+",
              label: "Sessions",
            },
            {
              value: "10",
              label: "Coaches",
            },
            {
              value: "24",
              label: "Hr Access",
            },
          ]}
        />
      </section>

      {/* Lessons Cards — image-backed */}
      <section ref={cardsRef} className="relative py-16 md:py-24 lg:py-32 grain-overlay">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {lessons.map((lesson, i) => (
              <motion.div
                key={lesson.id}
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
                  delay: i * 0.1,
                  duration: 0.6,
                }}
                className="group relative overflow-hidden bg-card border border-border hover:border-primary hover:shadow-[0_0_25px_-5px_hsl(var(--primary)/0.3)] transition-all duration-300 flex flex-col"
              >
                {/* Image area */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={lesson.image}
                    alt={lesson.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  <span className="absolute top-4 right-4 z-10 px-2 py-1 bg-primary text-primary-foreground text-xs uppercase tracking-wider font-medium">
                    {lesson.tag}
                  </span>
                  <div className="absolute inset-x-0 bottom-0 z-10 p-6">
                    <span className="text-xs text-primary uppercase tracking-wider block mb-1">
                      {lesson.type}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl text-foreground">
                      {lesson.title}
                    </h3>
                    <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                      {lesson.schedule}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 text-center md:text-left">
                  <p className="text-sm text-muted-foreground mb-6 flex-1">{lesson.description}</p>
                  <Button onClick={() => scrollToForm(lesson.title)} className="group/btn w-full">
                    Book Session{" "}
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-16 md:py-24 lg:py-32 bg-secondary grain-overlay">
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
              The Process
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              HOW LIVE
              <br />
              <span className="text-primary text-glow">COACHING WORKS</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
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
                className="border-t border-border pt-8 text-center md:text-left"
              >
                <span className="font-display text-6xl md:text-7xl text-primary block mb-6">
                  {s.num}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                  {s.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{s.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form — Online Live Lesson Demo */}
      <section
        ref={formRef}
        className="relative py-16 md:py-24 lg:py-32 grain-overlay scroll-mt-20"
      >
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
                Book a Live Demo
              </span>
              <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
                YOUR FIRST
                <br />
                <span className="text-muted-foreground">SESSION ON ZOOM</span>
              </h2>
              <p className="text-muted-foreground mt-6 leading-relaxed max-w-xl mx-auto">
                Reserve a free 30-minute live demo with a GRIT coach. We'll meet over Zoom, talk
                goals, and run a sample lesson tailored to your level.
              </p>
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
                  YOUR SESSION IS CONFIRMED
                </h3>
                <p className="text-muted-foreground mb-2">
                  A Zoom link will be emailed to you 1 hour before your session.
                </p>
                <div className="inline-flex items-center gap-2 text-primary text-sm uppercase tracking-wider mt-4">
                  <Video className="w-4 h-4" /> Delivered via Zoom
                </div>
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
                  <Input required placeholder="Your full name" className={inputCls} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Email Address
                    </label>
                    <Input required type="email" placeholder="you@email.com" className={inputCls} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Lesson
                    </label>
                    <select
                      value={selectedLesson}
                      onChange={(e) => setSelectedLesson(e.target.value)}
                      className="flex h-10 w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]"
                    >
                      <option value="">Select a lesson</option>
                      {lessonOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Preferred Date
                    </label>
                    <Input required type="date" className={inputCls} />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                      Time Slot
                    </label>
                    <select className="flex h-10 w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)]">
                      <option value="7:00 AM">7:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="6:00 PM">6:00 PM</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-muted-foreground uppercase tracking-wider mb-2 block">
                    Goals (Optional)
                  </label>
                  <textarea
                    rows={4}
                    placeholder="What do you want to work on?"
                    className="flex w-full border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_0_3px_hsl(var(--primary)/0.25)] resize-none"
                  />
                </div>
                <Button type="submit" size="xl" className="w-full md:w-auto group">
                  Confirm Booking
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </motion.form>
            )}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="relative py-16 grain-overlay">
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
            transition={{
              delay: 0.2,
            }}
            className="p-8 bg-secondary border border-border flex flex-col md:flex-row md:items-center justify-between gap-8 items-center text-center md:text-left"
          >
            <div className="flex items-center gap-6 md:gap-8 flex-wrap justify-center md:justify-start">
              {[
                {
                  value: "50+",
                  label: "Video Lessons",
                },
                {
                  value: "10",
                  label: "Expert Coaches",
                },
                {
                  value: "24/7",
                  label: "Access",
                },
              ].map((stat) => (
                <div key={stat.label}>
                  <span className="font-display text-3xl text-foreground">{stat.value}</span>
                  <span className="text-sm text-muted-foreground ml-2">{stat.label}</span>
                </div>
              ))}
            </div>

            <Button variant="outline" onClick={scrollToCards} className="group">
              Explore All Content
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
