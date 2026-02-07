import React from 'react';
import { Reveal } from './Reveal';
import { Mail } from 'lucide-react';

export const Planners: React.FC = () => {
  return (
    <section className="py-20 bg-rose-50/50 border-t border-rose-100">
      <div className="container mx-auto px-6 text-center">
        <Reveal>
          <div className="max-w-3xl mx-auto">
            <span className="text-rose-500 font-semibold tracking-wider text-sm uppercase mb-3 block">
              Partnership
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-6">
              Wedding Planner? Jadi Partner Invilio
            </h2>
            <p className="text-stone-600 text-lg mb-8">
              Tawarkan undangan digital premium ke klien kamu sebagai nilai tambah. 
              Program partner kami gratis, tanpa komitmen, dan memberikan akses fitur eksklusif.
            </p>
            <a 
              href="mailto:hello@invilio.id?subject=Partner%20Inquiry"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full border-2 border-stone-900 text-stone-900 font-medium hover:bg-stone-900 hover:text-white transition-all duration-300"
            >
              <Mail className="w-5 h-5" />
              Hubungi Kami
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};