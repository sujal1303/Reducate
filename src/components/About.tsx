"use client";

import { motion } from "framer-motion";
import { User, ShieldCheck, Globe } from "lucide-react";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-secondary font-bold tracking-widest uppercase text-sm"
          >
            Our Legacy
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold mt-4"
          >
            A Tradition of Excellence
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground mt-6 max-w-2xl mx-auto text-lg"
          >
            Sponsored by ASIA Charitable Trust (since 1965), JG University bridges the gap between traditional academics and modern industry demands.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* President Message */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass p-8 md:p-12 rounded-[2.5rem] relative"
          >
            <div className="absolute top-0 right-12 -translate-y-1/2 w-20 h-20 bg-brand-primary rounded-2xl flex items-center justify-center text-white shadow-2xl">
              <User size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-4">President&apos;s Message</h3>
            <p className="text-muted-foreground leading-relaxed italic mb-8">
              &quot;Knowledge is the power that no one can take away from you. The education system of today needs to be upgraded to impart knowledge that is not only cognitive but also experiential so as to help students shape their future.&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-secondary/20 flex items-center justify-center text-brand-secondary font-bold">MP</div>
              <div>
                <h4 className="font-bold">M.P Chandran</h4>
                <p className="text-xs text-muted-foreground">President, JG University</p>
              </div>
            </div>
          </motion.div>

          {/* Provost Message */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-primary text-white p-8 md:p-12 rounded-[2.5rem] relative"
          >
             <div className="absolute top-0 right-12 -translate-y-1/2 w-20 h-20 bg-brand-secondary rounded-2xl flex items-center justify-center text-brand-primary shadow-2xl">
              <ShieldCheck size={40} />
            </div>
            <h3 className="text-2xl font-bold mb-4">Director-General&apos;s Vision</h3>
            <p className="text-slate-300 leading-relaxed italic mb-8">
              &quot;Excellence is a matter of choice. JG University aims to bring excellence in everything that it does. We stand by the idea of knowledge beyond books and provide students a real-life experience.&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-brand-secondary font-bold">AD</div>
              <div>
                <h4 className="font-bold">Dr. CA Achyut Dani</h4>
                <p className="text-xs text-slate-400">Director-General and Provost</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { label: "Founded", val: "1965", icon: Globe },
            { label: "Colleges", val: "17+", icon: User },
            { label: "Programs", val: "50+", icon: User },
            { label: "Schools", val: "3", icon: User },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-5xl font-display font-black text-brand-secondary mb-2">{stat.val}</div>
              <div className="text-sm text-muted-foreground font-bold uppercase tracking-widest">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
