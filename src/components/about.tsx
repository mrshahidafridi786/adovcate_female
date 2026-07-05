'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Target, Shield, Compass, Award, HeartHandshake } from 'lucide-react';

interface CounterProps {
  value: number;
  suffix?: string;
}

function Counter({ value, suffix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 1.5; // in seconds
      const stepTime = Math.max(Math.floor((duration * 1000) / end), 15);
      
      const timer = setInterval(() => {
        start += Math.ceil(end / 100);
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(start);
        }
      }, stepTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-serif text-4xl sm:text-5xl font-extrabold text-accent-gold block mb-1">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-[#070b13] relative overflow-hidden">
      {/* Decorative side shape */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-96 bg-accent-gold/5 rounded-l-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with premium presentation */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative w-72 h-96 sm:w-80 sm:h-[420px] md:w-[350px] md:h-[450px] group cursor-pointer"
            >
              {/* Soft background shape */}
              <div className="absolute inset-2 bg-gradient-to-tr from-accent-gold via-accent-gold/10 to-transparent rounded-2xl animate-pulse-slow pointer-events-none" />
              
              {/* Gold border glow */}
              <div className="absolute inset-0 rounded-2xl border border-accent-gold/20 animate-gold-glow pointer-events-none" />

              {/* Professional image containers */}
              <div className="w-[95%] h-[95%] mx-auto mt-2.5 rounded-2xl overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow-xl relative z-10">
                <img
                  src="/javeria-1.jpg"
                  alt="Advocate Javeria Durrani speaking at a panel discussion"
                  className="w-full h-full object-cover scale-[1.03] group-hover:scale-[1.10] transition-transform duration-700"
                />
                
                {/* Visual Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              </div>

              {/* Floating Tag: High Court Licensed */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="absolute -bottom-4 -right-4 z-20 glass-card px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-lg border border-accent-gold/30"
              >
                <Award className="w-4.5 h-4.5 text-accent-gold" />
                <div className="text-left">
                  <span className="block text-[8px] uppercase tracking-wider text-slate-400 font-bold">Licensed by</span>
                  <span className="block text-[10px] font-bold text-primary-navy dark:text-white">KP Bar Council</span>
                </div>
              </motion.div>

              {/* Floating Tag: Client protection */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="absolute -top-4 -left-4 z-20 glass-card px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg border border-accent-gold/20"
              >
                <HeartHandshake className="w-4 h-4 text-emerald-500" />
                <span className="text-[10px] font-bold text-primary-navy dark:text-white">Client-First Approach</span>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Text Details */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-accent-gold uppercase block mb-3">
                Biography
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-navy dark:text-white mb-6">
                About Advocate Javeria Durrani
              </h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed font-sans text-base">
                Advocate Javeria Durrani is a dedicated, highly respected legal professional providing comprehensive legal services in Peshawar. She represents individuals, families, employees, landlords, tenants, and businesses while maintaining the highest parameters of professionalism, absolute confidentiality, and client-focused representation.
              </p>
              <p className="text-slate-600 dark:text-slate-300 mb-8 leading-relaxed font-sans text-base">
                With a robust history of trial advocacy and deep knowledge of judicial precedents, she is licensed to practice before the High Court and district courts. Known for her analytical precision, she represents clients across civil rights, family litigation, services disputes, customs, property inheritance issues, and tax tribunal matters.
              </p>
            </motion.div>

            {/* Mission, Vision, Values Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="p-5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4.5 h-4.5 text-accent-gold" />
                  <h4 className="font-serif text-base font-bold text-primary-navy dark:text-white">Our Mission</h4>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                  To deliver expert legal representation with absolute commitment, defending client rights with integrity and detail.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="p-5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Compass className="w-4.5 h-4.5 text-accent-gold" />
                  <h4 className="font-serif text-base font-bold text-primary-navy dark:text-white">Our Vision</h4>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                  To create a trusted legal sanctuary, simplifying court procedures and providing a strategic shield for our clients.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="p-5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4.5 h-4.5 text-accent-gold" />
                  <h4 className="font-serif text-base font-bold text-primary-navy dark:text-white">Core Values</h4>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                  Absolute confidentiality, client-centered approach, strategic defense, and transparent ethical court advocacy.
                </p>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Statistics Bar */}
        <div className="mt-16 border-t border-slate-100 dark:border-slate-900 pt-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <Counter value={8} suffix="+" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Years Experience
              </span>
            </div>
            <div>
              <Counter value={600} suffix="+" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Cases Handled
              </span>
            </div>
            <div>
              <Counter value={450} suffix="+" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Satisfied Clients
              </span>
            </div>
            <div>
              <Counter value={15} suffix="+" />
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Organizations Served
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
