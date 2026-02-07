import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`flex items-center gap-2 group ${className}`}>
      {/* Hand-drawn style envelope icon with accessibility attributes */}
      <svg 
        width="32" 
        height="32" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className="text-stone-800 group-hover:text-rose-500 transition-colors duration-300"
        role="img"
        aria-label="Ikon Amplop Invilio"
      >
        <path d="M21.5 6.5C21.5 4.5 19.5 3.5 17.5 3.5H6.5C4.5 3.5 2.5 4.5 2.5 6.5V17.5C2.5 19.5 4.5 20.5 6.5 20.5H17.5C19.5 20.5 21.5 19.5 21.5 17.5V6.5Z" />
        <path d="M2.5 8L12 14.5L21.5 8" />
        <path d="M12 15.5C13.5 14.5 15.5 13 15.5 11.5C15.5 10.5 14.5 9.5 13.5 9.5C12.8 9.5 12.3 9.8 12 10.2C11.7 9.8 11.2 9.5 10.5 9.5C9.5 9.5 8.5 10.5 8.5 11.5C8.5 13 10.5 14.5 12 15.5Z" />
      </svg>
      <span className="font-serif text-2xl font-bold tracking-wide text-stone-800 group-hover:text-rose-500 transition-colors duration-300">
        invilio
      </span>
    </div>
  );
};