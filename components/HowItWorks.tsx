import React from 'react';
import { Step } from '../types';
import { Reveal } from './Reveal';

const steps: Step[] = [
  {
    number: "01",
    title: "Pilih Template",
    description: "Telusuri galeri desain kami dan pilih yang paling cocok dengan karakter kalian."
  },
  {
    number: "02",
    title: "Isi Detail",
    description: "Lengkapi informasi acara, upload foto prewedding, dan atur detail RSVP."
  },
  {
    number: "03",
    title: "Share ke Tamu",
    description: "Dapatkan link unikmu dan sebarkan ke keluarga serta sahabat melalui WhatsApp."
  }
];

export const HowItWorks: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-stone-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <Reveal className="mb-20">
          <h2 className="font-serif text-3xl md:text-5xl text-stone-900 text-center">
            Semudah Menghitung <span className="italic text-rose-500">1, 2, 3</span>
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-stone-200 -z-10" />

          {steps.map((step, idx) => (
            <Reveal key={idx} className="relative flex flex-col items-center text-center">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-stone-100 flex items-center justify-center mb-8 shadow-sm relative z-10">
                <span className="font-serif text-3xl text-rose-500 font-bold">{step.number}</span>
              </div>
              <h3 className="text-2xl font-serif text-stone-900 mb-4">{step.title}</h3>
              <p className="text-stone-600 max-w-xs">{step.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};