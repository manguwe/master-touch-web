import { useState } from "react";
import { Phone, Mail, MapPin, Send, MessageCircle } from "lucide-react";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Name: ${form.name}%0AEmail: ${form.email}%0APhone: ${form.phone}%0AMessage: ${form.message}`;
    window.open(`https://wa.me/263785286435?text=${msg}`, "_blank");
  };

  return (
    <div>
      <section className="py-24 md:py-32 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary text-center mb-4">Contact Us</h1>
            <p className="text-muted-foreground text-center max-w-xl mx-auto mb-12">Get in touch with MasterTouch Services. We'd love to hear from you.</p>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <SectionReveal>
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-primary mb-1">Phone</h3>
                    <a href="tel:+263785286435" className="text-muted-foreground hover:text-secondary transition-colors">+263 785 286 435</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-primary mb-1">Email</h3>
                    <a href="mailto:takundakusakadza25@gmail.com" className="text-muted-foreground hover:text-secondary transition-colors">takundakusakadza25@gmail.com</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-primary mb-1">Location</h3>
                    <p className="text-muted-foreground">Harare, Zimbabwe</p>
                  </div>
                </div>
                <GoldButton href="https://wa.me/263785286435" className="mt-4">
                  <MessageCircle className="w-4 h-4" /> Chat on WhatsApp
                </GoldButton>
              </div>
            </SectionReveal>

            <SectionReveal>
              <form onSubmit={handleSubmit} className="bg-card rounded-2xl p-8 border border-border shadow-lg space-y-4">
                <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <textarea placeholder="Your Message" rows={4} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground text-sm" />
                <GoldButton type="submit" className="w-full justify-center"><Send className="w-4 h-4" /> Send Message</GoldButton>
              </form>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-96">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121059.04582025984!2d30.97168475!3d-17.8251657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1931a4ee2f91bfb7%3A0x5e64eab78c55debb!2sHarare%2C%20Zimbabwe!5e0!3m2!1sen!2sus!4v1234567890"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Map"
        />
      </section>
    </div>
  );
};

export default Contact;
