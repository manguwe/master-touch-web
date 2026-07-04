import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Package, Monitor, Briefcase, ShoppingCart, X, MessageCircle, Truck, BadgeCheck, Handshake, Globe } from "lucide-react";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";

const products = [
  { icon: Package, title: "Building Materials", desc: "Cement, bricks, steel, roofing materials, tiles, and more for your construction needs. We source quality materials at competitive prices." },
  { icon: Monitor, title: "Electronics", desc: "Quality electronics and gadgets at competitive wholesale and retail prices — laptops, phones, accessories, and more." },
  { icon: Briefcase, title: "Office Supplies", desc: "Stationery, furniture, and equipment for a productive workspace. Bulk orders available for businesses." },
  { icon: ShoppingCart, title: "Custom Orders", desc: "Can't find what you need? We source and deliver custom orders from local and international suppliers." },
];

const advantages = [
  { icon: Truck, title: "Fast Delivery", desc: "Quick and reliable delivery across Harare and surrounding areas." },
  { icon: BadgeCheck, title: "Quality Assured", desc: "Every product is vetted for quality before it reaches our clients." },
  { icon: Handshake, title: "Competitive Pricing", desc: "We negotiate the best rates so you get value for every dollar spent." },
  { icon: Globe, title: "Wide Network", desc: "Access to both local and international suppliers for diverse product range." },
];

const Trading = () => {
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 relative z-10">
          <SectionReveal>
            <div className="flex flex-col md:flex-row items-center gap-10 max-w-5xl mx-auto">
              <div className="text-center md:text-left flex-1">
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">General Trading & Suppliers</h1>
                <p className="text-white/80 text-lg mb-4">
                  We buy and sell quality goods, connecting clients with reliable products at competitive prices across Zimbabwe.
                </p>
                <p className="text-white/60 mb-8">Building materials • Electronics • Office suppliers • Custom sourcing</p>
                <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20inquire%20about%20products">
                  <MessageCircle className="w-4 h-4" /> Inquire Now
                </GoldButton>
              </div>
              <div className="flex-1">
                <img src="/images/trading-logistics.jpg" alt="Trading and logistics — trucks, cargo, and worldwide shipping" className="rounded-2xl shadow-2xl w-full max-w-md mx-auto" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">Our Products</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">Quality goods across multiple categories to meet all your business and personal needs.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <SectionReveal key={p.title}>
                <button onClick={() => setSelectedProduct(p)}
                  className="w-full text-left bg-card rounded-xl p-6 border border-border hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group h-full">
                  <p.icon className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{p.title}</h3>
                  <p className="text-muted-foreground text-sm">{p.desc}</p>
                </button>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Why Trade With MasterTouch?</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {advantages.map((a) => (
              <SectionReveal key={a.title}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <a.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{a.title}</h3>
                  <p className="text-muted-foreground text-sm">{a.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">How It Works</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Send Your Inquiry", desc: "Contact us via WhatsApp or phone with the products you need." },
              { step: "02", title: "Get a Quote", desc: "We'll source the best prices and send you a detailed quotation." },
              { step: "03", title: "Receive Delivery", desc: "Once confirmed, we deliver your products quickly and reliably." },
            ].map((item) => (
              <SectionReveal key={item.step}>
                <div className="text-center">
                  <div className="text-secondary font-heading text-5xl font-bold mb-4">{item.step}</div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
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
            <h2 className="font-heading text-3xl font-bold text-white mb-4">Need Products or Suppliers?</h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8">Get in touch today and let us source the best quality products at competitive prices for you.</p>
            <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20inquire%20about%20products">
              <MessageCircle className="w-4 h-4" /> Contact Us on WhatsApp
            </GoldButton>
          </SectionReveal>
        </div>
      </section>

      {/* Product modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelectedProduct(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-2xl p-8 max-w-md w-full shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedProduct(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
              <selectedProduct.icon className="w-12 h-12 text-secondary mb-4" />
              <h3 className="font-heading text-2xl font-bold text-primary mb-3">{selectedProduct.title}</h3>
              <p className="text-muted-foreground mb-6">{selectedProduct.desc}</p>
              <GoldButton href={`https://wa.me/263785286435?text=I%20want%20to%20request%20product:%20${selectedProduct.title}`} className="w-full justify-center">
                Request via WhatsApp
              </GoldButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Trading;
