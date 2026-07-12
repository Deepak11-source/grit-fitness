import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import lessonForm from "@/assets/lesson-form.jpg";
import lessonNutrition from "@/assets/lesson-nutrition.jpg";
import lessonLive from "@/assets/lesson-live.jpg";
const lessons = [
  {
    id: 1,
    title: "Fundamentals of Form",
    type: "Video Course",
    duration: "12 Episodes",
    image: lessonForm,
    tag: "Popular",
  },
  {
    id: 2,
    title: "Nutrition Masterclass",
    type: "Guide",
    duration: "8 Chapters",
    image: lessonNutrition,
    tag: "New",
  },
  {
    id: 3,
    title: "Live Coaching Sessions",
    type: "Weekly Live",
    duration: "Every Thursday",
    image: lessonLive,
    tag: "Members Only",
  },
];
export function LessonsSection() {
  const navigate = useNavigate();
  return (
    <section id="lessons" className="relative py-24 md:py-32 grain-overlay">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16 text-center md:text-left items-center md:items-end">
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
          >
            <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
              Learn
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              KNOWLEDGE
              <br />
              <span className="text-muted-foreground">IS POWER</span>
            </h2>
          </motion.div>

          <motion.p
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
            className="text-muted-foreground max-w-md text-lg"
          >
            Expert-led content covering technique, nutrition, mindset, and recovery.
          </motion.p>
        </div>

        {/* Lessons Grid */}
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
              className="group relative aspect-[4/5] overflow-hidden bg-card border border-border hover:border-primary transition-all duration-300 cursor-pointer"
              onClick={() => navigate("/lessons")}
            >
              {/* Background Image */}
              <img
                src={lesson.image}
                alt={lesson.title}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />

              {/* Tag */}
              <span className="absolute top-4 right-4 z-10 px-2 py-1 bg-primary text-primary-foreground text-xs uppercase tracking-wider font-medium">
                {lesson.tag}
              </span>

              {/* Content */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-6 md:p-8">
                <span className="text-xs text-primary uppercase tracking-wider block mb-2">
                  {lesson.type}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-foreground group-hover:text-primary transition-colors">
                  {lesson.title}
                </h3>
                <p className="text-sm text-muted-foreground mt-2 mb-4">{lesson.duration}</p>

                <Button
                  variant="minimal"
                  size="sm"
                  className="px-0 group/btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate("/lessons");
                  }}
                >
                  <Play className="w-4 h-4" />
                  Start Learning
                </Button>
              </div>

              {/* Corner Decoration */}
              <div className="absolute bottom-0 right-0 w-12 h-12 overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity z-10">
                <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[48px] border-b-primary border-l-[48px] border-l-transparent" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Bar */}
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
            delay: 0.4,
          }}
          className="mt-16 p-8 bg-secondary border border-border flex flex-col md:flex-row items-center md:items-center justify-between gap-8 text-center md:text-left"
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

          <Button onClick={() => navigate("/lessons")}>Explore All Content</Button>
        </motion.div>
      </div>
    </section>
  );
}
