import React, { useState } from 'react';
import { Send, CheckCircle2, Loader2 } from 'lucide-react';
import { Reveal } from './Reveal';

export const EarlyAccess: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <section id="early-access" className="py-24 bg-white relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto bg-stone-900 rounded-3xl p-8 md:p-16 text-center text-white overflow-hidden relative shadow-2xl">
          
          {/* Abstract circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500 rounded-full blur-[100px] opacity-20 translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-400 rounded-full blur-[80px] opacity-20 -translate-x-1/3 translate-y-1/3" />

          <Reveal>
            <h2 className="font-serif text-3xl md:text-5xl mb-6">
              Jadilah yang Pertama
            </h2>
            <p className="text-stone-300 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
              Kami sedang membangun platform undangan digital terbaik di Indonesia. 
              Daftar sekarang dan dapatkan akses gratis sebagai salah satu dari 20 pasangan pertama.
            </p>

            {status === 'success' ? (
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 inline-flex flex-col items-center animate-in fade-in zoom-in duration-500">
                <CheckCircle2 className="w-12 h-12 text-rose-400 mb-4" />
                <h3 className="text-xl font-medium mb-2">Terima Kasih!</h3>
                <p className="text-stone-300">Kami sudah mencatat email kamu. Tunggu kabar baik dari kami ya! 🚀</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm text-rose-400 hover:text-rose-300 underline underline-offset-4"
                >
                  Daftarkan email lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col gap-4">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Masukkan alamat email kamu"
                    className="w-full px-6 py-4 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:bg-white/20 transition-all text-center md:text-left"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full px-8 py-4 rounded-full bg-rose-500 text-white font-medium hover:bg-rose-600 transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    <>
                      Daftar Sekarang
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
                <p className="text-xs text-stone-500 mt-2">
                  *Kami akan email kamu saat Invilio siap. Tidak ada spam.
                </p>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};