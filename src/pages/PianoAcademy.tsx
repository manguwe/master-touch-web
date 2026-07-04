import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, BookOpen, GraduationCap, Users, Award, X, MessageCircle, Star, Headphones } from "lucide-react";
import GoldButton from "@/components/GoldButton";
import SectionReveal from "@/components/SectionReveal";

const courses = [
  { icon: BookOpen, title: "Music Theory", desc: "Comprehensive theory covering notation, harmony, rhythm, and ear training from beginner to advanced levels." },
  { icon: Music, title: "Piano Performance", desc: "Hands-on piano training focusing on technique, repertoire, finger technique, and musical expression." },
  { icon: GraduationCap, title: "Beginner to Advanced", desc: "Structured curriculum for all skill levels with clear progression milestones and personalized goals." },
  { icon: Users, title: "One-on-One Lessons", desc: "Personalized instruction tailored to your goals, learning pace, and musical interests." },
  { icon: Award, title: "ABRSM Exam Preparation", desc: "ABRSM and other music examination preparation with proven results and structured practice plans." },
  { icon: Headphones, title: "Sight-Reading", desc: "Develop your ability to read and play music at sight, an essential skill for every serious pianist." },
];

const focusAreas = [
  "Piano Performance", "Finger Technique", "Interpretation", "Sight-Reading", "Music Theory", "Repertoire", "ABRSM"
];

const PianoAcademy = () => {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 md:py-36 overflow-hidden" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 relative z-10">
          <SectionReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-secondary font-heading text-sm uppercase tracking-widest mb-2">Classical Piano & Music Theory</p>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">Piano Pathway Academy</h1>
                <p className="text-white/80 text-lg mb-4 leading-relaxed">
                  Professional music lessons in theory and piano practical training. Whether beginner or advanced, we nurture talent with discipline, creativity, and a love for music.
                </p>
                <p className="text-secondary font-heading italic text-lg mb-8">"We develop skill, confidence, and musical excellence."</p>
                <div className="flex flex-wrap gap-4">
                  <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20enroll%20at%20Piano%20Pathway%20Academy">Enroll Now</GoldButton>
                  <a href="https://wa.me/263785286435" target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-[hsl(142,70%,35%)] hover:bg-[hsl(142,70%,30%)] text-white px-8 py-3 rounded-lg font-semibold text-sm transition-all">
                    <MessageCircle className="w-4 h-4" /> WhatsApp Inquiry
                  </a>
                </div>
              </div>
              <div className="relative">
                <img src="/images/piano-lesson.jpg" alt="Piano lesson" className="rounded-2xl shadow-2xl w-full h-80 object-cover" />
                <img src="/images/piano-studio.jpg" alt="Piano studio session" className="absolute -bottom-6 -left-6 w-44 h-44 rounded-xl shadow-xl object-cover border-4 border-background hidden md:block" />
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Focus Areas */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {focusAreas.map((area) => (
              <span key={area} className="bg-secondary/10 text-secondary font-heading text-sm font-semibold px-5 py-2 rounded-full border border-secondary/20">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* About the Instructor */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
              <img src="/images/piano-flyer.jpg" alt="Victory Kays — Piano Instructor" className="rounded-2xl shadow-2xl w-full" />
              <div>
                <h2 className="font-heading text-3xl font-bold text-primary mb-4">Meet Your Instructor</h2>
                <h3 className="font-heading text-xl text-secondary mb-4">Victory Kays</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Victory Kays is a classically trained pianist and music educator with years of experience teaching students of all ages and levels. His teaching philosophy combines technical rigour with creative expression.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Specializing in classical piano and ABRSM examination preparation, Victory has helped numerous students achieve their musical goals — from passing exams with distinction to performing at recitals.
                </p>
                <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20learn%20more%20about%20piano%20lessons">Book a Trial Lesson</GoldButton>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Courses */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary text-center mb-4">What You'll Learn</h2>
            <p className="text-muted-foreground text-center max-w-2xl mx-auto mb-12">A structured curriculum designed to build your skills from the ground up.</p>
          </SectionReveal>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <SectionReveal key={course.title}>
                <button onClick={() => setSelectedCourse(course)}
                  className="w-full text-left bg-card rounded-xl p-6 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full">
                  <course.icon className="w-10 h-10 text-secondary mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="font-heading text-lg font-bold text-primary mb-2">{course.title}</h3>
                  <p className="text-muted-foreground text-sm">{course.desc}</p>
                </button>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-primary text-center mb-4">Affordable Pricing</h2>
            <p className="text-muted-foreground text-center max-w-lg mx-auto mb-12">Quality music education at prices accessible to everyone.</p>
            <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
              <div className="bg-card rounded-xl p-8 border border-border text-center shadow-lg">
                <h3 className="font-heading text-xl font-bold text-primary mb-2">Online Lessons</h3>
                <p className="text-secondary text-4xl font-bold mb-1">$5 – $10</p>
                <p className="text-muted-foreground text-sm mb-4">30 min – 1 Hour</p>
                <ul className="text-muted-foreground text-sm space-y-2 text-left">
                  <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> Flexible scheduling</li>
                  <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> Learn from anywhere</li>
                  <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> Video call sessions</li>
                </ul>
              </div>
              <div className="bg-card rounded-xl p-8 border-2 border-secondary/40 text-center shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-secondary text-secondary-foreground px-4 py-1.5 text-xs font-bold rounded-bl-lg">Most Popular</div>
                <h3 className="font-heading text-xl font-bold text-primary mb-2">Home Lessons</h3>
                <p className="text-secondary text-4xl font-bold mb-1">$10 – $15</p>
                <p className="text-muted-foreground text-sm mb-4">30 min – 1 Hour</p>
                <ul className="text-muted-foreground text-sm space-y-2 text-left">
                  <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> In-person instruction</li>
                  <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> Hands-on correction</li>
                  <li className="flex items-center gap-2"><Star className="w-4 h-4 text-secondary" /> Personalized feedback</li>
                </ul>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20" style={{ background: "linear-gradient(135deg, hsl(270,50%,15%), hsl(270,50%,25%))" }}>
        <div className="container mx-auto px-4 text-center">
          <SectionReveal>
            <h2 className="font-heading text-3xl font-bold text-white mb-4">Start Your Musical Journey Today</h2>
            <p className="text-white/70 max-w-xl mx-auto mb-8">Whether you're picking up the piano for the first time or preparing for your next ABRSM exam, Victory Kays is here to guide you.</p>
            <GoldButton href="https://wa.me/263785286435?text=I%20want%20to%20enroll%20at%20Piano%20Pathway%20Academy">Enroll Now via WhatsApp</GoldButton>
          </SectionReveal>
        </div>
      </section>

      {/* Course modal */}
      <AnimatePresence>
        {selectedCourse && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setSelectedCourse(null)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card rounded-2xl p-8 max-w-md w-full shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => setSelectedCourse(null)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"><X className="w-5 h-5" /></button>
              <selectedCourse.icon className="w-12 h-12 text-secondary mb-4" />
              <h3 className="font-heading text-2xl font-bold text-primary mb-3">{selectedCourse.title}</h3>
              <p className="text-muted-foreground mb-6">{selectedCourse.desc}</p>
              <GoldButton href="https://wa.me/263785286435?text=I%20am%20interested%20in%20the%20course:%20" className="w-full justify-center">
                Enroll via WhatsApp
              </GoldButton>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PianoAcademy;
