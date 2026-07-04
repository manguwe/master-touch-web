import { ShoppingCart, Home, Shirt, Smartphone, Paintbrush, Wrench, MessageCircle, Star, Package, Truck, Shield } from "lucide-react";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";
import { motion } from "framer-motion";

const categories = [
  {
    icon: Home, title: "Home & Construction", items: ["Tiles", "Paint", "Construction tools", "Building supplies"],
    img: "/images/tiling.jpg",
  },
  {
    icon: Shirt, title: "Fashion", items: ["Clothes", "Shoes", "Accessories"],
    img: "/images/trading-logistics.jpg",
  },
  {
    icon: Smartphone, title: "Electronics & Gadgets", items: ["Phone accessories", "Small electronics", "Smart gadgets"],
    img: "/images/kitchen2.jpg",
  },
];

const features = [
  { icon: Star, title: "Quality Products", desc: "Every item is vetted for quality before listing." },
  { icon: Truck, title: "Fast Delivery", desc: "Same-day and next-day delivery across Harare." },
  { icon: Shield, title: "Secure Ordering", desc: "Order via WhatsApp with payment on delivery." },
  { icon: Package, title: "Wide Selection", desc: "From home supplies to fashion and electronics." },
];

const popularProducts = [
  { name: "Premium Floor Tiles", price: "From $8/sqm", category: "Home & Construction", img: "/images/tiles-floor.jpg" },
  { name: "Interior Wall Paint (20L)", price: "From $25", category: "Home & Construction", img: "/images/painting1.jpg" },
  { name: "Construction Tool Set", price: "From $45", category: "Home & Construction", img: "/images/tile-cutting.jpg" },
  { name: "Phone Accessories Bundle", price: "From $5", category: "Electronics", img: "/images/kitchen1.jpg" },
];

const OnlineShop = () => (
  <div>
    {/* Hero */}
    <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
      <div className="container mx-auto px-4 relative z-10">
        <SectionReveal>
          <div className="text-center max-w-3xl mx-auto">
            <ShoppingCart className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">MasterTouch Online Shop</h1>
            <p className="text-white/80 text-lg mb-4">Your digital marketplace for quality products — home improvement, fashion, electronics, and everyday essentials.</p>
            <p className="text-secondary font-heading italic text-lg mb-8">"Quality products, delivered to your door."</p>
            <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20order%20from%20MasterTouch%20Online%20Shop">
              <MessageCircle className="w-4 h-4" /> Order on WhatsApp
            </GoldButton>
          </div>
        </SectionReveal>
      </div>
    </section>

    {/* Categories */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">Shop by Category</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">Browse our curated product categories</p>
        </SectionReveal>
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <SectionReveal key={cat.title}>
              <motion.div whileHover={{ y: -8 }} className="bg-card rounded-2xl overflow-hidden border border-border shadow-lg group">
                <div className="h-48 bg-cover bg-center relative" style={{ backgroundImage: `url(${cat.img})` }}>
                  <div className="absolute inset-0 bg-primary/50 group-hover:bg-primary/30 transition-all" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <cat.icon className="w-12 h-12 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-heading text-xl font-bold text-primary mb-3">{cat.title}</h3>
                  <ul className="space-y-1.5 mb-4">
                    {cat.items.map((item) => (
                      <li key={item} className="text-muted-foreground text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-secondary rounded-full" /> {item}
                      </li>
                    ))}
                  </ul>
                  <GoldButton href={`https://wa.me/263785286435?text=I%20want%20to%20order%20from%20${cat.title}`} className="w-full justify-center text-xs">
                    Order Now
                  </GoldButton>
                </div>
              </motion.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Popular Products */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Popular Products</h2>
        </SectionReveal>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {popularProducts.map((p) => (
            <SectionReveal key={p.name}>
              <div className="bg-card rounded-xl overflow-hidden border border-border hover:shadow-xl transition-all group">
                <div className="h-40 bg-cover bg-center group-hover:scale-105 transition-transform duration-500" style={{ backgroundImage: `url(${p.img})` }} />
                <div className="p-4">
                  <span className="text-xs text-secondary font-semibold">{p.category}</span>
                  <h4 className="font-heading text-sm font-bold text-primary mt-1">{p.name}</h4>
                  <p className="text-secondary font-bold mt-1">{p.price}</p>
                  <a href={`https://wa.me/263785286435?text=I%20want%20to%20order:%20${p.name}`} target="_blank" rel="noopener noreferrer"
                    className="mt-3 block text-center bg-secondary/10 text-secondary text-xs font-semibold py-2 rounded-lg hover:bg-secondary hover:text-secondary-foreground transition-all">
                    Order on WhatsApp
                  </a>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Features */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Why Shop With Us</h2>
        </SectionReveal>
        <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {features.map((f) => (
            <SectionReveal key={f.title}>
              <div className="text-center">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{f.title}</h3>
                <p className="text-muted-foreground text-sm">{f.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
      <div className="container mx-auto px-4 text-center">
        <SectionReveal>
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Ready to Shop?</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">Browse our products and order directly via WhatsApp. Fast delivery, quality guaranteed.</p>
          <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20browse%20MasterTouch%20Online%20Shop">
            <MessageCircle className="w-4 h-4" /> Start Shopping
          </GoldButton>
        </SectionReveal>
      </div>
    </section>
  </div>
);

export default OnlineShop;
