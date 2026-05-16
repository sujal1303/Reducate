"use client";

import { motion } from "framer-motion";
import { Briefcase, Code, Cpu, Scale, Microscope, Plane } from "lucide-react";
import { cn } from "@/lib/utils";

const schools = [
  {
    title: "School of Management",
    desc: "BBA, iMBA, MBA with specializations in International Trade & Finance.",
    icon: Briefcase,
    color: "bg-blue-500",
  },
  {
    title: "School of Computing",
    desc: "BCA, iMCA, iMSc (IT), B.Tech CSE, AI, Machine Learning & Data Science.",
    icon: Code,
    color: "bg-indigo-500",
  },
  {
    title: "School of Engineering",
    desc: "B.Tech in CSE, IT, AI-ML, Big Data, and Cyber Security.",
    icon: Cpu,
    color: "bg-orange-500",
  },
  {
    title: "School of Science",
    desc: "Forensic Science, Cyber Forensic, Quantum Computing, and Clinical Embryology.",
    icon: Microscope,
    color: "bg-emerald-500",
  },
  {
    title: "School of Aviation",
    desc: "Aviation, Hospitality & Travel Management programmes.",
    icon: Plane,
    color: "bg-sky-500",
  },
  {
    title: "School of Law",
    desc: "LL.B. and LL.M. programmes with interdisciplinary approach.",
    icon: Scale,
    color: "bg-rose-500",
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 px-6 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-brand-accent font-bold uppercase tracking-widest text-sm"
            >
              Academic Excellence
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-display font-bold mt-4"
            >
              Our Schools & <span className="text-brand-secondary">Programmes</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <button className="px-8 py-3 bg-brand-primary text-white dark:bg-brand-secondary dark:text-brand-primary rounded-xl font-bold hover:shadow-xl transition-all">
              View All Courses
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {schools.map((school, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-8 bg-background border border-border rounded-[2rem] hover:border-brand-secondary/50 hover:shadow-2xl transition-all"
            >
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform shadow-lg",
                school.color
              )}>
                <school.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-brand-secondary transition-colors">{school.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {school.desc}
              </p>
              <div className="flex items-center gap-2 text-sm font-bold text-brand-primary dark:text-brand-secondary group-hover:gap-4 transition-all">
                Learn More <Code size={16} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
