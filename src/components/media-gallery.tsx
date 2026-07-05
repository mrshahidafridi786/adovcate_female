'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Calendar, Radio, Award, FileText } from 'lucide-react';

const MEDIA_ITEMS = [
  {
    id: 1,
    title: 'Panel Discussion: Youth Legal Awareness',
    subtitle: 'Guest Speaker',
    tag: 'Speaking Engagement',
    image: '/javeria-1.jpg',
    icon: Award,
    date: 'July 2, 2026',
    description: 'Invited as guest speaker by SEE, DOSTI, and Global Education Campaign at a panel discussion in Peshawar. Addressed key topics relating to youth rights, cyber security guidelines, and legal protections.',
  },
  {
    id: 2,
    title: 'Cyber Crime Awareness Campaign',
    subtitle: 'Jazba Times USA Newspaper Feature',
    tag: 'Press Feature',
    image: '/javeria-2.jpg',
    icon: FileText,
    date: 'June 2026',
    description: 'Featured in Jazba Times USA newspaper clipping for organizing and addressing the digital safety awareness session in Peshawar. Educated students on regional cybercrime laws and harassment regulations.',
  },
  {
    id: 3,
    title: 'Legal Consultant on Public Airwaves',
    subtitle: 'Pakhtunkhwa Radio FM 92.2 Peshawar',
    tag: 'Radio Broadcast',
    image: '/javeria-3.jpg',
    icon: Radio,
    date: 'Weekly Show',
    description: 'Weekly guest consultant at Pakhtunkhwa Radio FM 92.2, Peshawar. Conducted live call-in sessions resolving public inquiries regarding family law, partition suits, and civil procedures.',
  },
  {
    id: 4,
    title: 'Appreciation Shield Presentation',
    subtitle: 'The Jazba Times America Feature',
    tag: 'Honor & Press',
    image: '/javeria-4.jpg',
    icon: Award,
    date: 'June 7, 2026',
    description: 'Presented with a shield of appreciation for her legal contributions in spreading digital safety awareness, covered by Global Times News Agency Europe and The Jazba Times America.',
  },
];

export default function MediaGallery() {
  const [selectedItem, setSelectedItem] = useState<typeof MEDIA_ITEMS[0] | null>(null);

  return (
    <section id="media-recognition" className="py-24 bg-[#F8FAFC] dark:bg-[#090d16] relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute right-0 top-0 w-64 h-64 bg-accent-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute left-0 bottom-0 w-64 h-64 bg-primary-navy/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-semibold tracking-[0.25em] text-accent-gold uppercase block mb-3">
            Press &amp; Presence
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-navy dark:text-white mb-4">
            Media &amp; Recognition
          </h2>
          <div className="w-12 h-1 bg-accent-gold mx-auto mb-4" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            A visual record of legal awareness seminars, weekly radio legal clinics, and national/international press features.
          </p>
        </div>

        {/* Media Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {MEDIA_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={() => setSelectedItem(item)}
                className="glass-card rounded-2xl overflow-hidden border-slate-100 hover:border-accent-gold/30 hover:shadow-xl transition-all duration-300 group cursor-pointer flex flex-col justify-between h-[450px]"
              >
                {/* Image Container with Zoom */}
                <div className="h-56 relative overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                  
                  {/* Floating Tag */}
                  <span className="absolute top-4 left-4 px-2.5 py-1 text-[9px] font-bold tracking-wider uppercase bg-accent-gold text-primary-navy rounded-md shadow-md">
                    {item.tag}
                  </span>

                  {/* Zoom Overlay icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-primary-navy/80 dark:bg-accent-gold/80 text-white dark:text-primary-navy flex items-center justify-center backdrop-blur-sm">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-1.5 text-slate-400 dark:text-slate-500 mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span className="text-[10px] font-semibold uppercase tracking-wider">{item.date}</span>
                    </div>
                    
                    <h3 className="font-serif text-base font-bold text-primary-navy dark:text-white mb-2 group-hover:text-accent-gold transition-colors duration-300 line-clamp-2">
                      {item.title}
                    </h3>
                    
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed font-sans line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 text-[10px] font-bold tracking-wider uppercase text-accent-gold mt-3">
                    <Icon className="w-3.5 h-3.5" />
                    <span>View Press Details</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox / Overlay Detail View */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-card max-w-4xl w-full rounded-3xl overflow-hidden border-accent-gold/20 shadow-2xl relative grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/60 text-white hover:bg-accent-gold hover:text-primary-navy transition-colors backdrop-blur-sm"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Left Column: Full-Height Image */}
              <div className="md:col-span-7 bg-slate-950 flex items-center justify-center max-h-[50vh] md:max-h-[90vh] overflow-hidden">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-contain max-h-[50vh] md:max-h-[85vh]"
                />
              </div>

              {/* Right Column: Detailed Text info */}
              <div className="md:col-span-5 p-8 flex flex-col justify-between bg-white dark:bg-[#0c121e] overflow-y-auto max-h-[40vh] md:max-h-[90vh]">
                <div>
                  <span className="inline-block px-3 py-1 rounded bg-accent-gold/10 text-[9px] tracking-widest font-bold text-accent-gold uppercase mb-4">
                    {selectedItem.tag}
                  </span>
                  
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-primary-navy dark:text-white mb-2 leading-tight">
                    {selectedItem.title}
                  </h3>
                  
                  <h4 className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-6 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-accent-gold" />
                    {selectedItem.subtitle} — {selectedItem.date}
                  </h4>
                  
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans font-medium mb-6">
                    {selectedItem.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent-gold/10 flex items-center justify-center shrink-0">
                      {<selectedItem.icon className="w-4 h-4 text-accent-gold" />}
                    </div>
                    <span className="text-[10px] font-bold text-primary-navy dark:text-white uppercase tracking-wider">
                      Verified Media Press Event
                    </span>
                  </div>
                  
                  <button 
                    onClick={() => setSelectedItem(null)}
                    className="w-full py-3 rounded-lg text-xs font-bold uppercase tracking-wider border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-accent-gold dark:hover:border-accent-gold hover:text-accent-gold transition-colors text-center"
                  >
                    Close Viewer
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
