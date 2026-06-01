import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './sections/HeroSection';
import { SearchChangeSection } from './sections/SearchChangeSection';
import { MissionSection } from './sections/MissionSection';
import { SolutionSection } from './sections/SolutionSection';
import { CtaSection } from './sections/CtaSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main id="home">
        <HeroSection />
        <SearchChangeSection />
        <MissionSection />
        <SolutionSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
