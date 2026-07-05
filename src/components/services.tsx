'use client';

import { motion, Variants } from 'framer-motion';
import { 
  Scale, Shield, Users, Home, Building2, Briefcase, Landmark, DollarSign 
} from 'lucide-react';

const SERVICES = [
  {
    title: 'Civil Law & Litigation',
    icon: Scale,
    description: 'Protecting civil liberties and handling disputes before trial and appellate courts.',
    subServices: ['Civil Rights Litigation', 'Civil Suits & Injunctions', 'Recovery Suits', 'Appellate Advocacy'],
  },
  {
    title: 'Criminal Law & Defense',
    icon: Shield,
    description: 'Providing aggressive defense representation, protecting fundamental constitutional rights.',
    subServices: ['Bail Petitions', 'Trial Representation', 'Appeals & Revisions', 'Procedural Defense'],
  },
  {
    title: 'Family Law & Domestic Relations',
    icon: Users,
    description: 'Handling sensitive domestic matters with empathy, confidentiality, and legal precision.',
    subServices: ['Divorce Matters', 'Khula (Separation)', 'Child Custody Disputes', 'Maintenance Claims'],
  },
  {
    title: 'Property & Inheritance Law',
    icon: Home,
    description: 'Resolving complex estate division, property verifications, and title challenges.',
    subServices: ['Ownership Issues', 'Inheritance Distribution', 'Possession Cases', 'Partition Suits'],
  },
  {
    title: 'Landlord & Tenant Litigation',
    icon: Building2,
    description: 'Securing interests in commercial and residential rental disputes and contracts.',
    subServices: ['Eviction Litigation', 'Rent Assessment Claims', 'Lease Agreements & Disputes'],
  },
  {
    title: 'Service Law & Tribunals',
    icon: Briefcase,
    description: 'Representing public and civil servants in service rights, suspensions, and promotions.',
    subServices: [
      'Promotion & Transfer Issues',
      'Dismissal & Suspension Cases',
      'Appointment Disputes',
      'Pension & Retirement Benefits',
      'Show Cause Notices',
      'Tribunal Representation'
    ],
  },
  {
    title: 'Customs & Minerals Law',
    icon: Landmark,
    description: 'Advising on regulatory imports, tariffs, mining rights, and lease concessions.',
    subServices: ['Customs Law & Appeals', 'Mines & Minerals Law', 'Regulatory Compliance & Licenses'],
  },
  {
    title: 'Taxation Law & Audits',
    icon: DollarSign,
    description: 'Managing compliance and filing appeals before provincial and federal tax authorities.',
    subServices: ['Income Tax Filings', 'Sales Tax Disputes', 'KPRA Matters', 'FBR Appeals & Audits'],
  },
];

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#F8FAFC] dark:bg-[#090d16] relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute left-0 top-0 w-64 h-64 bg-primary-navy/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-64 h-64 bg-accent-gold/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-accent-gold uppercase block mb-3">
            Expertise &amp; Practice
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-navy dark:text-white mb-4">
            Practice Areas &amp; Services
          </h2>
          <div className="w-12 h-1 bg-accent-gold mx-auto mb-4" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A comprehensive, multi-disciplinary legal practice tailored to protect individual rights and foster corporate compliance under Pakistani jurisprudence.
          </p>
        </div>

        {/* Practice Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                variants={cardVariants}
                whileHover={{ y: -8, boxShadow: '0 12px 30px rgba(0, 0, 0, 0.04)' }}
                className="glass-card p-7 rounded-2xl border-slate-100 hover:border-accent-gold/40 transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div>
                  <div className="w-11 h-11 rounded-xl bg-primary-navy/5 dark:bg-white/5 group-hover:bg-accent-gold/10 flex items-center justify-center mb-5 transition-colors duration-300">
                    <Icon className="w-5.5 h-5.5 text-slate-700 dark:text-slate-300 group-hover:text-accent-gold transition-colors duration-300" />
                  </div>
                  
                  <h3 className="font-serif text-lg font-bold text-primary-navy dark:text-white mb-3 group-hover:text-accent-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans mb-5">
                    {service.description}
                  </p>

                  {/* Sub-services tags list */}
                  <div className="flex flex-wrap gap-1.5 mb-2">
                    {service.subServices.map((sub, idx) => (
                      <span 
                        key={idx} 
                        className="text-[9px] font-sans font-medium px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 group-hover:bg-accent-gold/5 group-hover:text-accent-gold transition-colors duration-300"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] tracking-wider uppercase font-semibold text-accent-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300 flex items-center gap-1 mt-4">
                  Request Consultation <span className="text-xs">→</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
