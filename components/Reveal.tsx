import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // Optional delay for staggered effects (simplified implementation)
}

export const Reveal: React.FC<RevealProps> = ({ children, className = "" }) => {
  const { domRef, isVisible } = useScrollReveal();

  return (
    <div
      ref={domRef}
      className={`fade-in-section ${isVisible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
};