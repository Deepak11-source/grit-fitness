import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
export function CTASection() {
  const navigate = useNavigate();
  return (
    <section className="relative py-32 md:py-48 grain-overlay overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          initial={{
            scale: 0.8,
            opacity: 0,
          }}
          whileInView={{
            scale: 1,
            opacity: 0.03,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
          className="font-display text-[40vw] text-foreground leading-none"
        >
          GO
        </motion.div>
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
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
          className="max-w-3xl mx-auto"
        >
          <h2 className="font-display text-[clamp(3rem,10vw,8rem)] text-foreground leading-[0.85] mb-8">
            READY TO
            <br />
            <span className="text-primary text-glow">TRANSFORM?</span>
          </h2>

          <p className="text-xl text-muted-foreground mb-12 max-w-xl mx-auto">
            Step into the gym, meet the coaches, learn from the best. Your journey starts with a
            single rep.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" className="group" onClick={() => navigate("/training")}>
              Book Your Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              variant="outline"
              size="xl"
              className="group"
              onClick={() => navigate("/lessons")}
            >
              Explore Lessons
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
