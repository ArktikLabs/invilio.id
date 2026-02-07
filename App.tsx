import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { EarlyAccess } from './components/EarlyAccess';
import { Planners } from './components/Planners';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-rose-200 selection:text-rose-900">
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <EarlyAccess />
        <Planners />
      </main>
      <Footer />
    </div>
  );
};

export default App;