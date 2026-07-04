import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Truck, Package, Bus, Calendar, Users, Clock, Shield, MapPin, MessageCircle, Send, X, CheckCircle } from "lucide-react";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";

const deliveryServices = [
  { icon: Package, title: "Parcel Delivery", desc: "Fast and reliable parcel delivery across Harare and surrounding areas." },
  { icon: Truck, title: "Construction Material Transport", desc: "Heavy-duty transport for building materials, tiles, cement, and more." },
  { icon: Clock, title: "Same-Day Local Deliveries", desc: "Urgent deliveries completed the same day within Harare." },
  { icon: CheckCircle, title: "Business Deliveries", desc: "Regular scheduled deliveries for businesses and wholesalers." },
];

const transportServices = [
  { icon: Bus, title: "Private Transport Hire", desc: "Comfortable vehicles for private hire — airport transfers, errands, and more." },
  { icon: Users, title: "School Transport", desc: "Safe and reliable school transport for children with experienced drivers." },
  { icon: Calendar, title: "Church Transport", desc: "Group transport for church events, conferences, and outings." },
  { icon: MapPin, title: "Event Transport", desc: "Shuttle services for weddings, funerals, conferences, and corporate events." },
];

const whyUs = [
  { icon: Shield, title: "Safe & Insured", desc: "All vehicles are insured and drivers are vetted for safety." },
  { icon: Clock, title: "On-Time Guarantee", desc: "We value your time — punctual pickups and deliveries every time." },
  { icon: Truck, title: "Well-Maintained Fleet", desc: "Our vehicles are regularly serviced and maintained to the highest standard." },
  { icon: Users, title: "Professional Drivers", desc: "Experienced, courteous drivers committed to excellent service." },
];

const Logistics = () => {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", details: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Booking Request%0AName: ${form.name}%0APhone: ${form.phone}%0AService: ${form.service}%0ADate: ${form.date}%0ADetails: ${form.details}`;
    window.open(`https://wa.me/263785286435?text=${msg}`, "_blank");
    setBookingOpen(false);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 relative z-10">
          <SectionReveal>
            <div className="text-center max-w-3xl mx-auto">
              <Truck className="w-16 h-16 text-secondary mx-auto mb-6" />
              <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">Logistics & Mobility</h1>
              <p className="text-white/80 text-lg mb-4">
                Reliable delivery and transport solutions for individuals and businesses. From parcel deliveries to private transport hire and professional driver services.
              </p>
              <p className="text-secondary font-heading italic text-lg mb-8">"Safe, efficient, and dependable mobility solutions."</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <GoldButton onClick={() => setBookingOpen(true)}>Book a Service</GoldButton>
                <GoldButton href="https://wa.me/263785286435?text=I%20need%20a%20logistics%20service">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Booking
                </GoldButton>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Delivery Services */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">Delivery & Courier</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">Fast, reliable delivery services for every need.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {deliveryServices.map((s) => (
              <SectionReveal key={s.title}>
                <div className="bg-card rounded-xl p-6 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full text-center">
                  <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <s.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Transport Hire */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">Transport Hire</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">Professional transport services for every occasion.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {transportServices.map((s) => (
              <SectionReveal key={s.title}>
                <div className="bg-card rounded-xl p-6 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 h-full text-center">
                  <div className="w-14 h-14 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <s.icon className="w-7 h-7 text-secondary" />
                  </div>
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{s.title}</h3>
                  <p className="text-muted-foreground text-sm">{s.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-12">Why Choose MasterTouch Logistics?</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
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

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-white mb-4">Need a Delivery or Transport?</h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8">Book your service today — fast, reliable, and professional logistics solutions.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GoldButton onClick={() => setBookingOpen(true)}>Book Now</GoldButton>
              <GoldButton href="https://wa.me/263785286435?text=I%20need%20transport%20or%20delivery%20services">
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </GoldButton>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Booking Modal */}
      <AnimatePresence>
        {bookingOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setBookingOpen(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-2xl p-8 max-w-md w-full shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setBookingOpen(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
              <h3 className="font-heading text-2xl font-bold text-primary mb-6">Book a Service</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <select required value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm">
                  <option value="">Select Service</option>
                  <option>Parcel Delivery</option>
                  <option>Material Transport</option>
                  <option>Same-Day Delivery</option>
                  <option>Private Transport Hire</option>
                  <option>School Transport</option>
                  <option>Church Transport</option>
                  <option>Event Transport</option>
                </select>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <textarea placeholder="Additional Details" rows={3} value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <GoldButton type="submit" className="w-full justify-center"><Send className="w-4 h-4" /> Send Booking via WhatsApp</GoldButton>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Logistics;
