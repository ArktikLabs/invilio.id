import React from 'react';
import { Logo } from './Logo';
import { Instagram } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white pt-16 pb-8 border-t border-stone-100">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
          <div className="mb-6 md:mb-0">
            <Logo />
            <p className="mt-4 text-stone-500 text-sm max-w-xs text-center md:text-left">
              Undangan digital yang dirancang dengan cinta untuk momen bahagiamu.
            </p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="w-10 h-10 rounded-full bg-stone-50 flex items-center justify-center text-stone-600 hover:bg-rose-50 hover:text-rose-500 transition-colors">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="mailto:hello@invilio.id" className="px-4 py-2 rounded-full bg-stone-50 text-sm text-stone-600 hover:bg-rose-50 hover:text-rose-500 transition-colors font-medium">
              hello@invilio.id
            </a>
          </div>
        </div>
        
        <div className="border-t border-stone-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-stone-400">
          <p>© 2026 Invilio by Arktik Labs. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-stone-600">Privacy Policy</a>
            <a href="#" className="hover:text-stone-600">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};