import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { HeroStats } from "@/components/HeroStats";
import productsHero from "@/assets/products-hero.jpg";
import productDumbbell from "@/assets/product-dumbbell.jpg";
import productBands from "@/assets/product-bands.jpg";
import productKettlebell from "@/assets/product-kettlebell.jpg";
import productRope from "@/assets/product-rope.jpg";
import productRoller from "@/assets/product-roller.jpg";
const products = [
  {
    id: 1,
    name: "Pro Dumbbells",
    category: "Strength",
    price: "$299",
    image: productDumbbell,
    description:
      "Hex-head rubber-coated dumbbells in 10–80 lb pairs. Knurled steel handles. Built for high-rep abuse.",
  },
  {
    id: 2,
    name: "Resistance Bands",
    category: "Mobility",
    price: "$49",
    image: productBands,
    description:
      "Five-band set covering 5–125 lbs of tension. Latex-layered for stretch and snap-back resilience.",
  },
  {
    id: 3,
    name: "Cast Iron Kettlebell",
    category: "Functional",
    price: "$159",
    image: productKettlebell,
    description:
      "Single-piece cast iron with a powder-coated finish. Wide handle for two-hand swings, available 12–32 kg.",
  },
  {
    id: 4,
    name: "Speed Rope Pro",
    category: "Cardio",
    price: "$79",
    image: productRope,
    description:
      "Ball-bearing swivels, weighted handles, adjustable steel cable. Built for double-unders and round work.",
  },
  {
    id: 5,
    name: "Recovery Roller",
    category: "Recovery",
    price: "$89",
    image: productRoller,
    description:
      "High-density EVA foam with textured trigger nodes. Releases knots faster than smooth rollers.",
  },
];
const principles = [
  {
    num: "01",
    title: "Tested By Coaches",
    body: "Every item is stress-tested by our coaching team before it reaches you.",
  },
  {
    num: "02",
    title: "Zero Gimmicks",
    body: "No influencer deals. No padding. Just equipment that performs.",
  },
  {
    num: "03",
    title: "Built To Last",
    body: "Commercial-grade materials. If it breaks under normal use, we replace it.",
  },
];
export default function ProductsPage() {
  const storeRef = useRef(null);
  const gridRef = useRef(null);
  const scrollToStore = () =>
    storeRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  const scrollToGrid = () =>
    gridRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  return (
    <main className="relative overflow-hidden">
      <Navigation />

      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end lg:items-center overflow-hidden grain-overlay pb-32 lg:pb-0">
        <div className="absolute inset-0">
          <img src={productsHero} alt="GRIT gear" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/85 via-background/55 to-background/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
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
                Shop GRIT Gear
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
              GEAR THAT
              <br />
              <span className="text-primary text-glow">WORKS AS HARD</span>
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
              Premium training equipment. Tested by coaches. Built to last.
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
              <Button variant="outline" size="xl" className="group" onClick={scrollToGrid}>
                Explore Gear
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </motion.div>
          </div>
        </div>
        <HeroStats
          stats={[
            {
              value: "50+",
              label: "Products",
            },
            {
              value: "5",
              label: "Year Warranty",
            },
            {
              value: "100%",
              label: "Coach Tested",
            },
          ]}
        />
      </section>

      {/* Product Grid — image-top, description below */}
      <section ref={gridRef} className="relative py-16 md:py-24 grain-overlay">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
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
                className="group relative flex flex-col bg-card border border-border hover:border-primary hover:shadow-[0_0_25px_-5px_hsl(var(--primary)/0.3)] transition-all duration-300 cursor-pointer overflow-hidden"
                onClick={scrollToStore}
              >
                {/* Image area — fixed aspect, leaves room for description */}
                <div className="relative aspect-[16/10] overflow-hidden img-grit">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 text-xs text-primary uppercase tracking-wider bg-background/70 px-2 py-1 backdrop-blur-sm">
                    {product.category}
                  </span>
                </div>

                {/* Description block */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="font-display text-2xl md:text-3xl text-foreground leading-tight">
                      {product.name}
                    </h3>
                    <span className="font-display text-2xl text-primary shrink-0">
                      {product.price}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">
                    {product.description}
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full group/btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      scrollToStore();
                    }}
                  >
                    Visit Store
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The GRIT Difference */}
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
              The GRIT Difference
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              BUILT FOR
              <br />
              <span className="text-primary text-glow">REAL WORK</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {principles.map((p, i) => (
              <motion.div
                key={p.num}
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
                  {p.num}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-foreground mb-4">
                  {p.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locator */}
      <section
        ref={storeRef}
        className="relative py-16 md:py-24 lg:py-32 bg-secondary grain-overlay"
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
              Find A Store
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              VISIT US
              <br />
              <span className="text-muted-foreground">IN PERSON</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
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
              className="p-8 md:p-10 bg-card border border-border"
            >
              <h3 className="font-display text-2xl text-foreground mb-6">GRIT HQ — LOS ANGELES</h3>
              <div className="space-y-4 text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>
                    1250 Iron District, Suite 1<br />
                    Los Angeles, CA 90001
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <div>
                    <p>Mon – Fri: 6:00 AM – 10:00 PM</p>
                    <p>Sat – Sun: 8:00 AM – 8:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <p>+1 (213) 555-0199</p>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary shrink-0" />
                  <p>hello@gritfitness.com</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=1250+Iron+District+Los+Angeles+CA+90001"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="lg" className="mt-8 group">
                  Get Directions
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </a>
            </motion.div>

            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              className="overflow-hidden border border-border"
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3306.8!2d-118.25!3d34.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAwJzAwLjAiTiAxMTjCsDE1JzAwLjAiVw!5e0!3m2!1sen!2sus!4v1700000000000"
                width="100%"
                height="400"
                style={{
                  border: 0,
                }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="GRIT Store Location"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
