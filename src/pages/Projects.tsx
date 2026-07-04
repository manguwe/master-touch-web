import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import GoldButton from "@/components/GoldButton";
import { MapPin, CheckCircle, Clock, Hammer } from "lucide-react";

const projects = [
  {
    title: "Modern House Construction",
    location: "Harare",
    service: "Full Residential Build",
    status: "Completed",
    desc: "Full residential build including tiling, painting, plumbing, and electrical installation.",
    images: ["/images/tiling.jpg", "/images/tiles-floor.jpg"],
  },
  {
    title: "Bathroom Renovation",
    location: "Harare",
    service: "Tiling & Plumbing",
    status: "Completed",
    desc: "Complete bathroom renovation with modern tiling, bathtub installation, and plumbing work.",
    images: ["/images/bathroom-tiling.jpg", "/images/tile-cutting.jpg"],
  },
  {
    title: "Kitchen Makeover",
    location: "Harare",
    service: "Renovation & Painting",
    status: "Completed",
    desc: "Full kitchen renovation with custom tiling, countertop installation, and modern finishes.",
    images: ["/images/kitchen1.jpg", "/images/kitchen2.jpg"],
  },
  {
    title: "Interior Painting Project",
    location: "Harare",
    service: "Painting",
    status: "Completed",
    desc: "Professional interior painting with colour consultation and premium paint finishes.",
    images: ["/images/painting1.jpg", "/images/painting2.jpg"],
  },
  {
    title: "Plumbing Installation",
    location: "Harare",
    service: "Plumbing & Piping",
    status: "Completed",
    desc: "Complete plumbing installation for a residential property including water tank connections.",
    images: ["/images/plumbing-work.jpg", "/images/construction-team.jpg"],
  },
];

const Projects = () => (
  <div>
    {/* Hero */}
    <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
      <div className="container mx-auto px-4 relative z-10 text-center">
        <SectionReveal>
          <Hammer className="w-16 h-16 text-secondary mx-auto mb-6" />
          <h1 className="font-heading text-4xl md:text-6xl font-bold text-white mb-6">Our Projects</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">A showcase of our construction work — quality craftsmanship delivered on every project.</p>
        </SectionReveal>
      </div>
    </section>

    {/* Projects Grid */}
    <section className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="space-y-16">
          {projects.map((project, i) => (
            <SectionReveal key={project.title}>
              <div className={`grid md:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? "md:direction-rtl" : ""}`}>
                <div className={`grid grid-cols-2 gap-3 ${i % 2 === 1 ? "md:order-2" : ""}`}>
                  {project.images.map((img, j) => (
                    <motion.div key={j} whileHover={{ scale: 1.05 }} className="rounded-xl overflow-hidden shadow-lg group cursor-pointer">
                      <img src={img} alt={`${project.title} ${j + 1}`} className="w-full h-48 md:h-56 object-cover group-hover:scale-110 transition-transform duration-500" />
                    </motion.div>
                  ))}
                </div>
                <div className={i % 2 === 1 ? "md:order-1" : ""}>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-3">{project.title}</h3>
                  <div className="flex flex-wrap gap-3 mb-4">
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground"><MapPin className="w-4 h-4 text-secondary" /> {project.location}</span>
                    <span className="inline-flex items-center gap-1 text-sm text-muted-foreground"><Hammer className="w-4 h-4 text-secondary" /> {project.service}</span>
                    <span className="inline-flex items-center gap-1 text-sm text-secondary font-semibold">
                      {project.status === "Completed" ? <CheckCircle className="w-4 h-4" /> : <Clock className="w-4 h-4" />}
                      {project.status}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-4">{project.desc}</p>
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
          <h2 className="font-heading text-3xl font-bold text-white mb-4">Want Your Project Featured Here?</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">Let MasterTouch Construction bring your vision to life with quality workmanship.</p>
          <GoldButton to="/contact">Start Your Project</GoldButton>
        </SectionReveal>
      </div>
    </section>
  </div>
);

export default Projects;
