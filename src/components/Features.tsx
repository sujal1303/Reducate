"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Star, Zap, Users, Shield, Cpu, BookOpen, Clock } from "lucide-react";

const features = [
  { title: "NEP 2020 Compliant", icon: Shield },
  { title: "Industry Expert Faculty", icon: Users },
  { title: "Global Collaborations", icon: Star },
  { title: "Emerging Tech Focus", icon: Cpu },
  { title: "On-Job Training", icon: Zap },
  { title: "Capstone Projects", icon: BookOpen },
  { title: "24/7 Accessibility", icon: Clock },
  { title: "Global Internships", icon: CheckCircle2 },
];

export default function Features() {
  return (
    <section className="py-24 px-6 bg-brand-primary text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-secondary rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-accent rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold"
          >
            Why Choose <span className="text-brand-secondary">JG University?</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 mt-6 max-w-2xl mx-auto text-lg"
          >
            We provide a holistic environment that ensures a successful future for our students through innovation and excellence.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-secondary rounded-2xl flex items-center justify-center text-brand-primary mb-6 group-hover:rotate-12 transition-transform">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
            </motion.div>
          ))}
        </div>

        {/* CTA in Features */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 p-12 bg-gradient-to-r from-brand-secondary to-orange-400 rounded-[3rem] text-brand-primary flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-brand-secondary/20"
        >
          <div className="text-center md:text-left">
            <h3 className="text-3xl font-black mb-2">Ready to shape your future?</h3>
            <p className="font-medium opacity-80">Admissions are open for the academic year 2024-25.</p>
          </div>
          <button className="bg-brand-primary text-white px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 active:scale-95 transition-all shadow-xl">
            Apply Online Now
          </button>
        </motion.div>
      </div>
    </section>
  );
}
