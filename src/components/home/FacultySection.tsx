import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FACULTIES } from '../../constants';
import { SectionHeading } from '../ui/SectionHeading';
import { GraduationCap, Award, BookOpen, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export const FacultySection = () => {
  const [index, setIndex] = React.useState(0);
  const cardsToShow = { mobile: 1, tablet: 2, desktop: 4 };
  const total = FACULTIES.length;

  const next = () => setIndex((prev) => (prev + 1) % total);
  const prev = () => setIndex((prev) => (prev - 1 + total) % total);

  return (
    <section id="mentors" className="py-24 relative overflow-hidden bg-zinc-950/50">
      {/* Ambient background decorative elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-amber-600/3 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <SectionHeading 
            title="Expert Faculty" 
            subtitle="Guidance from India's most dedicated UPSC mentors."
            accent="The Mentors"
            centered={false}
            className="mb-0"
          />
          
          {/* Slider Controls */}
          <div className="flex items-center gap-3">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full glass border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-600/10 flex items-center justify-center text-zinc-400 hover:text-amber-500 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full glass border border-zinc-800 hover:border-amber-500/40 hover:bg-amber-600/10 flex items-center justify-center text-zinc-400 hover:text-amber-500 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <motion.div 
            className="flex gap-6"
            animate={{ x: `-${index * (100 / (window.innerWidth > 1024 ? 4 : window.innerWidth > 768 ? 2 : 1))}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {FACULTIES.map((faculty) => (
              <motion.div
                key={faculty.id}
                className="min-w-full md:min-w-[calc(50%-12px)] lg:min-w-[calc(25%-18px)] group"
              >
                <div className="glass rounded-[24px] overflow-hidden border border-zinc-800/80 hover:border-amber-500/30 transition-all duration-500 hover:shadow-2xl hover:shadow-amber-900/10 bg-zinc-900/40 backdrop-blur-md">
                  {/* Small Circular Profile */}
                  <div className="p-6 pb-2 text-center">
                    <div className="relative inline-block">
                      <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-2 border-amber-500/20 group-hover:border-amber-500/50 transition-colors duration-500">
                        <img 
                          src={faculty.image} 
                          alt={faculty.name}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                        />
                      </div>
                      <div className="absolute -bottom-1 right-2 w-7 h-7 bg-amber-600 rounded-full flex items-center justify-center border-2 border-zinc-900">
                        <Star className="w-3.5 h-3.5 fill-white text-white" />
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 pt-2 text-center space-y-3">
                    <div className="space-y-0.5">
                      <div className="text-amber-500 text-[9px] font-black uppercase tracking-widest opacity-80">
                        {faculty.subject}
                      </div>
                      <h3 className="text-lg font-black text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {faculty.name}
                      </h3>
                    </div>

                    <p className="text-zinc-500 text-[11px] leading-tight line-clamp-2 px-2">
                      {faculty.expertise}
                    </p>

                    <div className="flex items-center justify-center gap-1.5 pt-2 text-[10px] font-bold text-zinc-400">
                      <Award className="w-3.5 h-3.5 text-amber-500/60" />
                      {faculty.experience} Experience
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Indicator dots */}
        <div className="flex justify-center gap-2 mt-10 lg:hidden">
          {FACULTIES.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-1.5 rounded-full transition-all duration-300 ${index === i ? 'w-6 bg-amber-600' : 'w-2 bg-zinc-800'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
