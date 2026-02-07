import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Reveal } from './Reveal';

export const Hero: React.FC = () => {
  const scrollToAccess = () => {
    document.getElementById('early-access')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-rose-50/50 rounded-full blur-3xl opacity-60" />
         <div className="absolute top-20 right-0 w-96 h-96 bg-rose-100/40 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="container mx-auto px-6 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-800 text-sm font-medium mb-8 hover:bg-rose-100 transition-colors cursor-default">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
            </span>
            Terbatas untuk 20 pasangan pertama
          </div>
        </Reveal>

        <Reveal className="max-w-4xl mx-auto">
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-medium leading-tight text-stone-900 mb-6">
            Undangan Digital yang Bikin Tamu Bilang <span className="text-rose-500 italic">WOW</span>
          </h1>
        </Reveal>

        <Reveal className="max-w-2xl mx-auto mb-10">
          <p className="text-lg md:text-xl text-stone-600 leading-relaxed">
            Buat undangan pernikahan digital yang cantik, kelola RSVP, dan terima amplop digital — semua dalam satu platform yang elegan.
          </p>
        </Reveal>

        <Reveal>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={scrollToAccess}
              className="group px-8 py-4 bg-stone-900 text-white rounded-full font-medium text-lg hover:bg-rose-500 transition-all duration-300 shadow-xl shadow-stone-200 hover:shadow-rose-200 flex items-center gap-2"
            >
              Daftar Early Access — Gratis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          <p className="mt-4 text-sm text-stone-400">Tanpa kartu kredit. Setup instan.</p>
        </Reveal>
      </div>
    </section>
  );
};