import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";
import { Music, Hammer, ShoppingBag, ShoppingCart, Truck, ArrowRight, Star, Quote } from "lucide-react";

// Particle background
const Particles = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const particles: { x: number; y: number; r: number; dx: number; dy: number; o: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: Math.random() * 2 + 0.5, dx: (Math.random() - 0.5) * 0.5, dy: (Math.random() - 0.5) * 0.5, o: Math.random() * 0.5 + 0.1 });
    }
    let animId: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />;
};

const carouselSlides = [
  { title: "Piano Pathway Academy", desc: "Professional music education in theory and piano practical training.", img: "/images/piano-lesson.jpg", link: "/piano-academy", icon: Music },
  { title: "Construction & Contracting", desc: "Tiling, painting, renovations, and full project supervision.", img: "/images/kitchen1.jpg", link: "/construction", icon: Hammer },
  { title: "General Trading & Suppliers", desc: "Quality goods at competitive prices — building materials, electronics, and more.", img: "/images/trading-logistics.jpg", link: "/trading", icon: ShoppingBag },
  { title: "Online Shop", desc: "Home supplies, fashion, electronics, and everyday essentials delivered to your door.", img: "/images/tiles-floor.jpg", link: "/online-shop", icon: ShoppingCart },
  { title: "Logistics & Mobility", desc: "Reliable delivery and transport solutions for individuals and businesses.", img: "/images/plumbing-work.jpg", link: "/logistics", icon: Truck },
];

const stats = [
  { label: "Years Experience", value: 5 },
  { label: "Projects Completed", value: 150 },
  { label: "Happy Clients", value: 200 },
  { label: "Divisions", value: 5 },
];

const testimonials = [
  { name: "James M.", role: "Homeowner", text: "MasterTouch Construction delivered excellent work on our house renovation." },
  { name: "Mrs. Chikwanha", role: "Parent", text: "The music academy is professional and very inspiring for young students." },
  { name: "David T.", role: "Business Client", text: "Reliable supply services and good pricing." },
];

const Counter = ({ value }: { value: number }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        let start = 0;
        const step = Math.ceil(value / 60);
        const timer = setInterval(() => { start += step; if (start >= value) { setCount(value); clearInterval(timer); } else setCount(start); }, 30);
        observer.disconnect();
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);
  return <div ref={ref} className="font-heading text-4xl md:text-5xl font-bold text-secondary">{count}+</div>;
};

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((s) => (s + 1) % carouselSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%) 0%, hsl(270,60%,25%) 40%, hsl(280,50%,30%) 70%, hsl(270,40%,20%) 100%)" }}>
        <Particles />
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <img src="/images/logo-transparent.png" alt="MasterTouch" className="w-28 h-28 object-contain mx-auto mb-8 drop-shadow-[0_0_15px_hsla(38,70%,50%,0.4)]" />
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4">
              MasterTouch Holdings
            </h1>
            <p className="text-gradient-gold text-lg md:text-xl font-heading italic mb-6">Driven by Excellence and Integrity</p>
            <p className="text-white/70 max-w-2xl mx-auto text-base md:text-lg mb-10 leading-relaxed">
              A multi-industry holding company bringing professionalism, precision, and passion into construction, music education, trading, retail, and logistics across Zimbabwe.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <GoldButton to="/about">Explore Divisions <ArrowRight className="w-4 h-4" /></GoldButton>
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-white/30 text-white px-8 py-3 rounded-lg font-semibold text-sm hover:bg-white/10 transition-all">Contact Us</Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Carousel */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-12">Our Divisions</h2>
          </SectionReveal>
          <div className="relative overflow-hidden rounded-2xl h-[400px] md:h-[500px]">
            {carouselSlides.map((slide, i) => (
              <motion.div key={i} initial={false}
                animate={{ opacity: i === currentSlide ? 1 : 0, x: i === currentSlide ? 0 : 100 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0"
                style={{ pointerEvents: i === currentSlide ? "auto" : "none" }}>
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.img})` }} />
                <div className="absolute inset-0 bg-primary/70" />
                <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
                  <div>
                    <slide.icon className="w-12 h-12 text-secondary mx-auto mb-4" />
                    <h3 className="font-heading text-3xl md:text-4xl font-bold text-white mb-4">{slide.title}</h3>
                    <p className="text-white/80 max-w-lg mx-auto mb-8">{slide.desc}</p>
                    <GoldButton to={slide.link}>Learn More <ArrowRight className="w-4 h-4" /></GoldButton>
                  </div>
                </div>
              </motion.div>
            ))}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 z-20">
              {carouselSlides.map((_, i) => (
                <button key={i} onClick={() => setCurrentSlide(i)}
                  className={`w-3 h-3 rounded-full transition-all ${i === currentSlide ? "bg-secondary w-8" : "bg-white/40"}`} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((s) => (
              <SectionReveal key={s.label}>
                <Counter value={s.value} />
                <p className="text-white/70 mt-2 text-sm">{s.label}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Division Cards */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">What We Do</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">Excellence across every division we operate in.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {carouselSlides.map((slide) => (
              <SectionReveal key={slide.title}>
                <Link to={slide.link} className="group block bg-card rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border border-border">
                  <div className="h-40 bg-cover bg-center" style={{ backgroundImage: `url(${slide.img})` }} />
                  <div className="p-5">
                    <slide.icon className="w-7 h-7 text-secondary mb-2" />
                    <h3 className="font-heading text-base font-bold text-primary mb-1">{slide.title}</h3>
                    <p className="text-muted-foreground text-xs mb-3 line-clamp-2">{slide.desc}</p>
                    <span className="text-secondary text-xs font-semibold group-hover:gap-3 inline-flex items-center gap-1 transition-all">
                      Learn More <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-12">What Clients Say</h2>
          </SectionReveal>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {testimonials.map((t) => (
              <SectionReveal key={t.name}>
                <div className="bg-card rounded-xl p-6 border border-border shadow-lg h-full">
                  <Quote className="w-8 h-8 text-secondary/30 mb-3" />
                  <div className="flex gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-secondary fill-secondary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground text-sm italic mb-4">"{t.text}"</p>
                  <p className="font-heading font-bold text-primary text-sm">— {t.name}, <span className="font-normal text-muted-foreground">{t.role}</span></p>
                </div>
              </SectionReveal>
            ))}
          </div>
          <div className="text-center mt-8">
            <GoldButton to="/testimonials">View All Testimonials <ArrowRight className="w-4 h-4" /></GoldButton>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
