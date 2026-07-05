'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Users, Lock, Target, MessageSquare, Award, Scale, Landmark } from 'lucide-react';

const REASONS = [
  {
    title: 'Experienced Representation',
    description: 'Offering deep courtroom experience and strategic litigation skills to navigate complex legal procedures successfully.',
    icon: Scale,
  },
  {
    title: 'Confidential Consultation',
    description: 'Every legal discussion, case file, and private document is protected by strict client-attorney privilege rules.',
    icon: Lock,
  },
  {
    title: 'Client-Centered Approach',
    description: 'Prioritizing your concerns, keeping you updated at every phase, and alignment on expected legal outcomes.',
    icon: Users,
  },
  {
    title: 'Professional Court Representation',
    description: 'Serving as a fierce, articulate advocate before the High Court, district courts, and regulatory tribunals.',
    icon: Landmark,
  },
  {
    title: 'Transparent Communication',
    description: 'Providing regular updates on hearing schedules, document filings, and clear billing structures with zero hidden fees.',
    icon: MessageSquare,
  },
  {
    title: 'Ethical Practice',
    description: 'Operating under the highest standards of professional conduct, ensuring honest advice and realistic expectations.',
    icon: ShieldCheck,
  },
  {
    title: 'Strategic Legal Advice',
    description: 'Conducting thorough legal research and utilizing precedents to design proactive solutions for complex challenges.',
    icon: Target,
  },
  {
    title: 'Personalized Solutions',
    description: 'Recognizing that every dispute is unique, we draft customized defense briefs tailored to your specific goals.',
    icon: Award,
  },
];

export default function WhyChooseMe() {
  return (
    <section id="why-choose-me" className="py-24 bg-white dark:bg-[#070b13] relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-48 h-96 bg-primary-navy/5 rounded-r-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-accent-gold uppercase block mb-3">
            Our Commitment
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-navy dark:text-white mb-4">
            Why Choose Our Chambers
          </h2>
          <div className="w-12 h-1 bg-accent-gold mx-auto mb-4" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A legal practice grounded in professionalism, dedicated to providing strategic and secure advocacy for all clients.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {REASONS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="glass-card p-6.5 rounded-2xl border-slate-100 hover:border-accent-gold/30 hover:shadow-lg transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  <div className="w-10.5 h-10.5 rounded-xl bg-accent-gold/10 flex items-center justify-center mb-5 group-hover:bg-accent-gold/20 transition-colors">
                    <Icon className="w-5 h-5 text-accent-gold" />
                  </div>
                  
                  <h3 className="font-serif text-base font-bold text-primary-navy dark:text-white mb-2.5 group-hover:text-accent-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
