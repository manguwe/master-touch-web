import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import GoldButton from "@/components/GoldButton";

const testimonials = [
  {
    name: "James M.",
    role: "Homeowner, Harare",
    text: "MasterTouch Construction delivered excellent work on our house renovation. The tiling and painting were top-notch. Highly recommend!",
    rating: 5,
  },
  {
    name: "Mrs. Chikwanha",
    role: "Parent",
    text: "The music academy is professional and very inspiring for young students. My son has grown so much in his piano skills thanks to Victory.",
    rating: 5,
  },
  {
    name: "David T.",
    role: "Business Client",
    text: "Reliable supply services and good pricing. MasterTouch always delivers quality products on time. Great business partner.",
    rating: 5,
  },
  {
    name: "Sarah K.",
    role: "Client, Harare",
    text: "Their construction team transformed our bathroom completely. Professional, clean work, and they finished on schedule.",
    rating: 5,
  },
  {
    name: "Pastor Moyo",
    role: "Church Leader",
    text: "We've used MasterTouch for church event transport multiple times. Always reliable, punctual, and professional drivers.",
    rating: 5,
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <SectionReveal>
            <Quote className="w-16 h-16 text-secondary mx-auto mb-6" />
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">What Our Clients Say</h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">Real feedback from real clients across all our divisions.</p>
          </SectionReveal>
        </div>
      </section>

      {/* Carousel */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="bg-card rounded-2xl p-8 md:p-12 border border-border shadow-xl text-center"
              >
                <Quote className="w-10 h-10 text-secondary/30 mx-auto mb-6" />
                <div className="flex justify-center gap-1 mb-6">
                  {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-secondary fill-secondary" />
                  ))}
                </div>
                <p className="text-foreground text-lg md:text-xl leading-relaxed mb-8 italic">
                  "{testimonials[current].text}"
                </p>
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="font-heading text-2xl font-bold text-secondary">{testimonials[current].name[0]}</span>
                </div>
                <h4 className="font-heading text-lg font-bold text-primary">{testimonials[current].name}</h4>
                <p className="text-muted-foreground text-sm">{testimonials[current].role}</p>
              </motion.div>
            </AnimatePresence>

            <button onClick={() => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center shadow-lg hover:bg-secondary hover:text-secondary-foreground transition-all">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setCurrent((c) => (c + 1) % testimonials.length)}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 bg-card border border-border rounded-full flex items-center justify-center shadow-lg hover:bg-secondary hover:text-secondary-foreground transition-all">
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)}
                  className={`w-3 h-3 rounded-full transition-all ${i === current ? "bg-secondary w-8" : "bg-border"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Testimonials Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">All Reviews</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <SectionReveal key={t.name}>
                <div className="bg-card rounded-xl p-6 border border-border hover:shadow-xl transition-all h-full">
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                      <span className="font-heading text-sm font-bold text-secondary">{t.name[0]}</span>
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-primary text-sm">{t.name}</h4>
                      <p className="text-muted-foreground text-xs">{t.role}</p>
                    </div>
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
            <h2 className="font-heading text-3xl font-bold text-white mb-4">Join Our Satisfied Clients</h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8">Experience the MasterTouch difference — quality, integrity, and excellence in everything we do.</p>
            <GoldButton to="/contact">Get Started Today</GoldButton>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;
