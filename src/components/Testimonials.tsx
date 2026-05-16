"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Jigardan Gadhvi",
    role: "Celebrity Singer & Alumnus",
    content: "I owe a great deal to JG for shaping me into the person I am. The faculty members were more than just teachers; they served as mentors who supported and guided us.",
  },
  {
    name: "Yatendra Sinh Joddha",
    role: "Technical Head, TCS",
    content: "The BCA program provided me with a strong foundation in IT. The faculties focus on giving the best training gave me the opportunity to apply my knowledge in real-world scenarios.",
  },
  {
    name: "Krishna Soni",
    role: "Management Professional",
    content: "The Management programme offers cutting-edge course design and hands-on projects. The University places a strong emphasis on personality development.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-accent font-bold uppercase tracking-widest text-sm"
          >
            Alumni Stories
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mt-4"
          >
            What Our <span className="text-brand-secondary">Alumni</span> Say
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass p-8 rounded-[2rem] flex flex-col justify-between hover:border-brand-secondary/30 transition-all group"
            >
              <div>
                <Quote size={40} className="text-brand-secondary/20 mb-6 group-hover:text-brand-secondary transition-colors" />
                <p className="text-muted-foreground leading-relaxed italic mb-8">
                  &quot;{t.content}&quot;
                </p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-bold text-brand-primary">
                  {t.name[0]}
                </div>
                <div>
                  <h4 className="font-bold">{t.name}</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center gap-2"
        >
          {[1, 2, 3].map((i) => (
            <div key={i} className={`w-3 h-3 rounded-full ${i === 1 ? 'bg-brand-secondary' : 'bg-muted'}`} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
