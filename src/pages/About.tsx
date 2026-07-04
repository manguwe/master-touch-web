import { Eye, Target, Star, Users, Award, Briefcase } from "lucide-react";
import SectionReveal from "@/components/SectionReveal";
import GoldButton from "@/components/GoldButton";

const values = [
  { icon: Star, title: "Excellence", desc: "We pursue the highest standards in every project, ensuring quality that speaks for itself." },
  { icon: Users, title: "Integrity", desc: "Honesty and transparency are at the core of every interaction with our clients and partners." },
  { icon: Award, title: "Professionalism", desc: "From consultation to completion, we maintain a professional approach that earns trust." },
  { icon: Briefcase, title: "Innovation", desc: "We continuously adopt new methods and technologies to deliver cutting-edge solutions." },
];

const About = () => (
  <div>
    {/* Hero */}
    <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
      <div className="container mx-auto px-4 relative z-10">
        <SectionReveal>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">About MasterTouch Holdings</h1>
              <p className="text-white/80 text-lg leading-relaxed mb-4">
                MasterTouch Holdings is a multi-industry holding company committed to excellence, professionalism, and integrity. Founded by Victory Kusakadza, the company operates across construction, music education, general trading, online retail, and logistics.
              </p>
              <p className="text-white/70 leading-relaxed mb-8">
                With years of experience serving clients across Zimbabwe, MasterTouch has built a reputation for delivering quality results on time and within budget. Our diverse expertise allows us to serve clients across multiple sectors with a single, trusted partner.
              </p>
              <GoldButton to="/contact">Get In Touch</GoldButton>
            </div>
            <div className="flex justify-center">
              <img src="/images/founder-portrait.jpg" alt="Victory Kusakadza — Founder" className="w-72 h-72 md:w-80 md:h-80 rounded-2xl object-cover object-top shadow-2xl border-4 border-secondary/30" />
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {/* Mission & Vision */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <SectionReveal>
            <div className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-all glassmorphism text-center h-full">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-muted-foreground">To become a leading multi-industry service provider known for excellence, reliability, and innovation across Zimbabwe and beyond.</p>
            </div>
          </SectionReveal>
          <SectionReveal>
            <div className="bg-card rounded-2xl p-8 border border-border shadow-lg hover:shadow-xl transition-all glassmorphism text-center h-full">
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-heading text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-muted-foreground">To deliver professional, efficient, and high-quality services across all sectors we operate in, exceeding client expectations every step of the way.</p>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>

    {/* Core Values */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">Our Core Values</h2>
          <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">The principles that guide everything we do at MasterTouch.</p>
        </SectionReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v) => (
            <SectionReveal key={v.title}>
              <div className="bg-card rounded-xl p-6 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center h-full">
                <v.icon className="w-10 h-10 text-secondary mx-auto mb-4" />
                <h3 className="font-heading text-lg font-bold text-primary mb-2">{v.title}</h3>
                <p className="text-muted-foreground text-sm">{v.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>

    {/* Founder */}
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <SectionReveal>
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <img src="/images/founder-brand.jpg" alt="MasterTouch Brand" className="w-full rounded-2xl shadow-2xl" />
            <div>
              <h2 className="font-heading text-3xl font-bold text-primary mb-4">Founded on Integrity</h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-4">
                Under the leadership of Victory Kusakadza, MasterTouch has grown into a trusted name across multiple industries in Zimbabwe.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With a passion for excellence and a hands-on approach to every project, Victory ensures that MasterTouch maintains the highest standards of quality and client satisfaction.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From humble beginnings, the company has expanded to serve hundreds of clients across construction, music education, and general trading — always staying true to its founding values of excellence and integrity.
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>

    {/* CTA */}
    <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
      <div className="container mx-auto px-4 text-center">
        <SectionReveal>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">Ready to Work With Us?</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">Whether you need construction services, piano lessons, trading, online shopping, or logistics — MasterTouch Holdings is your trusted partner.</p>
          <GoldButton to="/contact">Contact Us Today</GoldButton>
        </SectionReveal>
      </div>
    </section>
  </div>
);

export default About;
