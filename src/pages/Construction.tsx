import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Paintbrush, Layers, Wrench, Zap, Droplets, HardHat, ClipboardCheck, X, Send, CheckCircle, Shield, Clock } from "lucide-react";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";

const services = [
  { icon: Layers, title: "Tiling (Floor & Wall)", desc: "Expert floor and wall tiling with precision patterns and durable finishes for residential and commercial spaces." },
  { icon: Paintbrush, title: "Painting", desc: "Interior and exterior painting with premium paints, colour consultation, and flawless finishes." },
  { icon: Wrench, title: "Renovations", desc: "Complete home and office renovations — from kitchen makeovers to full property remodels." },
  { icon: HardHat, title: "Ceiling Installation", desc: "Professional ceiling installation including suspended ceilings, PVC, and decorative finishes." },
  { icon: Droplets, title: "Plumbing", desc: "Full plumbing services from pipe fitting to bathroom installations and maintenance." },
  { icon: Zap, title: "Electrical Work", desc: "Licensed electrical installations, wiring, lighting design, and safety inspections." },
  { icon: ClipboardCheck, title: "Project Supervision", desc: "End-to-end project management ensuring quality, timelines, and budget adherence." },
];

const gallery = [
  { img: "/images/tiling.jpg", label: "Geometric Floor Tiling" },
  { img: "/images/kitchen1.jpg", label: "Kitchen Renovation" },
  { img: "/images/tiles-floor.jpg", label: "Checkerboard Flooring" },
  { img: "/images/kitchen2.jpg", label: "Modern Kitchen Finish" },
  { img: "/images/painting1.jpg", label: "Wall Painting" },
  { img: "/images/painting2.jpg", label: "Interior Painting" },
  { img: "/images/construction-team.jpg", label: "Our Team at Work" },
  { img: "/images/tile-cutting.jpg", label: "Precision Tile Cutting" },
  { img: "/images/bathroom-tiling.jpg", label: "Bathroom Tiling" },
  { img: "/images/plumbing-work.jpg", label: "Plumbing Installation" },
];

const whyUs = [
  { icon: CheckCircle, title: "Quality Guaranteed", desc: "We use premium materials and skilled craftsmen to ensure lasting results." },
  { icon: Shield, title: "Licensed & Insured", desc: "Fully registered and compliant with all building standards and regulations." },
  { icon: Clock, title: "On-Time Delivery", desc: "We respect deadlines and keep projects on schedule without compromising quality." },
];

const Construction = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "", description: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Name: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0ADescription: ${form.description}`;
    window.open(`https://wa.me/263785286435?text=${msg}`, "_blank");
    setQuoteOpen(false);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 relative z-10">
          <SectionReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">Construction & Contracting</h1>
                <p className="text-white/80 text-lg mb-4 leading-relaxed">
                  From tiling and painting to full renovations and project supervision, MasterTouch delivers quality workmanship with attention to every detail.
                </p>
                <p className="text-white/60 mb-8">Serving residential and commercial clients across Harare and beyond.</p>
                <GoldButton onClick={() => setQuoteOpen(true)}>Request a Free Quote</GoldButton>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <img src="/images/tiling.jpg" alt="Tiling work" className="rounded-xl shadow-xl w-full h-40 object-cover" />
                <img src="/images/construction-team.jpg" alt="Construction team" className="rounded-xl shadow-xl w-full h-40 object-cover" />
                <img src="/images/tile-cutting.jpg" alt="Tile cutting" className="rounded-xl shadow-xl w-full h-40 object-cover" />
                <img src="/images/bathroom-tiling.jpg" alt="Bathroom tiling" className="rounded-xl shadow-xl w-full h-40 object-cover" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">Our Services</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">Comprehensive construction and contracting solutions for every need.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <SectionReveal key={s.title}>
                <div className="bg-card rounded-xl p-6 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full">
                  <s.icon className="w-10 h-10 text-secondary mb-4" />
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Why Choose MasterTouch?</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {whyUs.map((w) => (
              <SectionReveal key={w.title}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <w.icon className="w-8 h-8 text-secondary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{w.title}</h3>
                  <p className="text-muted-foreground text-sm">{w.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Our Work</h2>
          </SectionReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((item, i) => (
              <SectionReveal key={i}>
                <div className="rounded-xl overflow-hidden group cursor-pointer relative">
                  <img src={item.img} alt={item.label} className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/60 transition-all duration-300 flex items-end">
                    <p className="text-white font-heading font-semibold text-sm p-4 opacity-0 group-hover:opacity-100 transition-opacity">{item.label}</p>
                  </div>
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
            <h2 className="font-heading text-3xl font-bold text-white mb-4">Start Your Project Today</h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8">Get a free, no-obligation quote for your construction or renovation project. We're ready to bring your vision to life.</p>
            <GoldButton onClick={() => setQuoteOpen(true)}>Get Your Free Quote</GoldButton>
          </SectionReveal>
        </div>
      </section>

      {/* Quote Modal */}
      <AnimatePresence>
        {quoteOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setQuoteOpen(false)}>
            <motion.div initial={{ x: 300, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 300, opacity: 0 }}
              className="bg-card rounded-2xl p-8 max-w-md w-full shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setQuoteOpen(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
              <h3 className="font-heading text-2xl font-bold text-primary mb-6">Request a Quote</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm">
                  <option value="">Select Service</option>
                  {services.map((s) => <option key={s.title} value={s.title}>{s.title}</option>)}
                </select>
                <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <GoldButton type="submit" className="w-full justify-center"><Send className="w-4 h-4" /> Send via WhatsApp</GoldButton>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Construction;
