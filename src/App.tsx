import React, { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Impact } from './sections/Impact';
import { Services } from './sections/Services';
import { Process } from './sections/Process';
import { Contact } from './sections/Contact';
import { SmoothScroll } from './components/SmoothScroll';
import { ScrollReveal } from './components/ScrollReveal';
import { ScrollProgress } from './components/ScrollProgress';
import { ParticlesBackground } from './components/ParticlesBackground';

export default function App() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) {
      document.documentElement.style.setProperty('--spot-opacity', '0');
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty('--spot-x', `${e.clientX}px`);
      document.documentElement.style.setProperty('--spot-y', `${e.clientY}px`);
    };
    
    window.addEventListener('pointermove', handlePointerMove);
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, []);

  return (
    <SmoothScroll>
      <ParticlesBackground />
      <ScrollProgress />
      
      <div className="relative min-h-screen">
        <Navbar />
        <main className="relative z-10">
          <Hero />
          
          <ScrollReveal animation="slide" delay={0.2}>
            <Process />
          </ScrollReveal>
          
          <ScrollReveal animation="perspective">
            <Projects />
          </ScrollReveal>
          
          <ScrollReveal animation="fade" delay={0.1}>
            <Impact />
          </ScrollReveal>
          
          <ScrollReveal animation="scale">
            <About />
          </ScrollReveal>
          
          <ScrollReveal animation="perspective" delay={0.2}>
            <Services />
          </ScrollReveal>
          
          <ScrollReveal animation="fade">
            <Contact />
          </ScrollReveal>
        </main>
        <footer className="border-t border-white/5 py-10 text-center text-sm text-zinc-500">
          <div className="container-px mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-2">
            <span>© {new Date().getFullYear()} BeyondRachit · Rachit Kushwaha</span>
            <span className="text-zinc-600">YouTube Thumbnail Designer · Meerut, UP</span>
          </div>
        </footer>
      </div>
    </SmoothScroll>
  );
}
