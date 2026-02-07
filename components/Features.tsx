import React from 'react';
import { Palette, ClipboardList, Gift, Link2 } from 'lucide-react';
import { Feature } from '../types';
import { Reveal } from './Reveal';

const featureList: Feature[] = [
  {
    icon: <Palette className="w-6 h-6 text-rose-500" />,
    title: "Template Premium",
    description: "Pilih dari koleksi desain eksklusif yang modern dan elegan. Bisa disesuaikan dengan tema warna pernikahanmu."
  },
  {
    icon: <ClipboardList className="w-6 h-6 text-rose-500" />,
    title: "RSVP Management",
    description: "Kelola daftar tamu dengan mudah. Dapatkan notifikasi kehadiran secara real-time dan export data kapan saja."
  },
  {
    icon: <Gift className="w-6 h-6 text-rose-500" />,
    title: "MoneyGift Digital",
    description: "Memudahkan tamu mengirim hadiah atau amplop digital langsung ke rekening bank atau e-wallet pilihanmu."
  },
  {
    icon: <Link2 className="w-6 h-6 text-rose-500" />,
    title: "Custom Link",
    description: "Bagikan undangan dengan link yang cantik dan mudah diingat, seperti invilio.id/romeo-juliet."
  }
];

export const Features: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <Reveal className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-serif text-3xl md:text-4xl text-stone-900 mb-4">
            Fitur Yang Kamu Butuhkan
          </h2>
          <p className="text-stone-600">
            Kami menyederhanakan proses pembuatan undangan agar kamu bisa fokus pada hal-hal indah lainnya.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featureList.map((feature, idx) => (
            <Reveal key={idx} className="h-full">
              <div className="h-full p-8 rounded-2xl bg-stone-50 hover:bg-rose-50/50 transition-colors duration-300 border border-stone-100 hover:border-rose-100 group">
                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-serif text-xl font-medium text-stone-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};