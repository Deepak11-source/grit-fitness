import { motion } from "framer-motion";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
export default function PrivacyPage() {
  return (
    <main className="relative overflow-hidden">
      <Navigation />

      <section className="relative pt-40 pb-24 md:pb-32 grain-overlay">
        <div className="container mx-auto px-6 lg:px-12 max-w-3xl">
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
              duration: 0.6,
            }}
          >
            <span className="text-sm font-medium text-primary tracking-widest uppercase mb-4 block">
              Legal
            </span>
            <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] text-foreground leading-none mb-12">
              PRIVACY
              <br />
              <span className="text-primary text-glow">POLICY</span>
            </h1>
          </motion.div>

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
              duration: 0.6,
            }}
            className="space-y-8 text-muted-foreground leading-relaxed"
          >
            <div>
              <h2 className="font-display text-2xl text-foreground uppercase mb-4">
                What We Collect
              </h2>
              <p>
                When you book a demo or sign up for a live session, we collect your name, email,
                phone number, and the preferences you choose (program, date, time slot). We don't
                sell, rent, or share this data with anyone outside of GRIT operations.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-foreground uppercase mb-4">
                How We Use It
              </h2>
              <p>
                Your information is used solely to confirm bookings, send Zoom links, and follow up
                on your training journey. Marketing emails are opt-in only — you can unsubscribe at
                any time with one click.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-foreground uppercase mb-4">Cookies</h2>
              <p>
                We use a minimal set of cookies for session management and basic analytics. No
                third-party advertising trackers, no cross-site fingerprinting.
              </p>
            </div>

            <div>
              <h2 className="font-display text-2xl text-foreground uppercase mb-4">Your Rights</h2>
              <p>
                You can request a copy of your data, ask us to correct it, or delete your account at
                any time by emailing <span className="text-primary">privacy@gritfitness.com</span>.
                We respond within 7 days.
              </p>
            </div>

            <p className="text-sm pt-8 border-t border-border">Last updated: April 2026</p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
