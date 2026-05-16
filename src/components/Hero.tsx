"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Code, Briefcase, Microscope, GraduationCap } from "lucide-react";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-6">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10 bg-university opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-brand-secondary/10 text-brand-secondary px-4 py-2 rounded-full text-sm font-bold mb-6 border border-brand-secondary/20">
            <Sparkles size={16} />
            <span>Empowering Future Leaders since 1965</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-display font-extrabold leading-[1.1] mb-6">
            New Age <br />
            <span className="text-brand-secondary">Tech-Driven</span> <br />
            University
          </h1>
          
          <p className="text-lg text-muted-foreground mb-8 max-w-lg leading-relaxed">
            JG University is a New Age Tech-Driven University offering programmes that evolve as per future industry demand, thus enabling its students to get into employment seamlessly.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="#apply"
              className="bg-brand-primary text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-brand-primary/90 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1 dark:bg-brand-secondary dark:text-brand-primary"
            >
              Start Your Journey <ArrowRight size={20} />
            </Link>
            <Link
              href="#programs"
              className="bg-white/50 dark:bg-white/5 backdrop-blur-md border border-border px-8 py-4 rounded-2xl font-bold hover:bg-white/80 dark:hover:bg-white/10 transition-all shadow-sm"
            >
              Explore Programs
            </Link>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-background bg-muted overflow-hidden">
                   <div className="w-full h-full bg-gradient-to-br from-slate-400 to-slate-600" />
                </div>
              ))}
            </div>
            <div className="text-sm font-medium">
              <span className="text-brand-secondary font-bold">5000+</span> Students Joined This Year
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/20">
             {/* Placeholder for Hero Image */}
             <div className="aspect-[4/5] bg-gradient-to-tr from-brand-primary to-slate-800 flex items-center justify-center p-12">
                <div className="grid grid-cols-2 gap-6 w-full">
                   <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex flex-col items-center justify-center gap-4 text-white">
                      <Code size={48} className="text-brand-secondary" />
                      <span className="font-bold">Computing</span>
                   </div>
                   <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex flex-col items-center justify-center gap-4 text-white translate-y-12">
                      <Briefcase size={48} className="text-brand-accent" />
                      <span className="font-bold">Business</span>
                   </div>
                   <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex flex-col items-center justify-center gap-4 text-white -translate-y-6">
                      <Microscope size={48} className="text-emerald-400" />
                      <span className="font-bold">Research</span>
                   </div>
                   <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 flex flex-col items-center justify-center gap-4 text-white translate-y-6">
                      <GraduationCap size={48} className="text-brand-secondary" />
                      <span className="font-bold">Masters</span>
                   </div>
                </div>
             </div>
          </div>
          
          {/* Floating Card */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 z-20 glass p-6 rounded-3xl shadow-2xl max-w-[200px]"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center text-white">
                <ArrowRight size={16} />
              </div>
              <span className="font-bold text-xs">100% Placement</span>
            </div>
            <p className="text-[10px] text-muted-foreground">Successfully placed in top Fortune 500 companies globally.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
