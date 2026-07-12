import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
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
    featured: true,
  },
  {
    id: 2,
    name: "Resistance Bands",
    category: "Mobility",
    price: "$49",
    image: productBands,
    featured: false,
  },
  {
    id: 3,
    name: "Cast Iron Kettlebell",
    category: "Functional",
    price: "$159",
    image: productKettlebell,
    featured: false,
  },
  {
    id: 4,
    name: "Speed Rope Pro",
    category: "Cardio",
    price: "$79",
    image: productRope,
    featured: false,
  },
  {
    id: 5,
    name: "Recovery Roller",
    category: "Recovery",
    price: "$89",
    image: productRoller,
    featured: false,
  },
];
export function ProductsSection() {
  return (
    <section id="products" className="relative py-24 md:py-32 grain-overlay">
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
              Equipment
            </span>
            <h2 className="font-display text-[clamp(2.5rem,6vw,5rem)] text-foreground leading-none">
              GEAR THAT
              <br />
              <span className="text-muted-foreground">WORKS AS HARD</span>
            </h2>
          </motion.div>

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
          >
            <Link to="/products">
              <Button variant="outline">
                View All Products
                <ArrowUpRight className="w-4 h-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Balanced Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Featured Product - Full Width on Mobile, Spans 2 rows on Desktop */}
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
              duration: 0.6,
            }}
            className="md:row-span-2 group"
          >
            <Link to="/products" className="block h-full">
              <div className="relative h-full min-h-[400px] md:min-h-full overflow-hidden bg-card img-grit cursor-pointer">
                <img
                  src={products[0].image}
                  alt={products[0].name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />

                {/* Product Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <div className="flex items-end justify-between">
                    <div>
                      <span className="text-xs text-primary uppercase tracking-wider">
                        {products[0].category}
                      </span>
                      <h3 className="font-display text-3xl md:text-4xl text-foreground mt-1">
                        {products[0].name}
                      </h3>
                    </div>
                    <span className="font-display text-2xl text-foreground">
                      {products[0].price}
                    </span>
                  </div>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden">
                  <div className="absolute top-0 right-0 w-0 h-0 border-t-[80px] border-t-primary border-l-[80px] border-l-transparent transition-all duration-300 group-hover:border-t-accent" />
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Secondary Products - 2x2 Grid */}
          {products.slice(1, 5).map((product, i) => (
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
                delay: 0.1 + i * 0.1,
                duration: 0.6,
              }}
              className="group relative aspect-[4/3] overflow-hidden bg-card img-grit"
            >
              <Link
                to="/products"
                className="absolute inset-0 z-20"
                aria-label={`View ${product.name}`}
              />
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />

              {/* Product Info */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs text-primary uppercase tracking-wider">
                      {product.category}
                    </span>
                    <h3 className="font-display text-xl md:text-2xl text-foreground mt-1">
                      {product.name}
                    </h3>
                  </div>
                  <span className="font-display text-lg text-foreground">{product.price}</span>
                </div>
              </div>

              {/* Hover Border */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-colors duration-300" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
