import React from 'react';
import { Reveal } from '../components/Reveal';
import { Search, Lightbulb, Palette, Rocket } from 'lucide-react';

const StepIcon = ({ kind }: { kind: 'search' | 'idea' | 'palette' | 'rocket' }) => (
  {
    search: <Search className="h-6 w-6" aria-hidden="true" />,
    idea: <Lightbulb className="h-6 w-6" aria-hidden="true" />,
    palette: <Palette className="h-6 w-6" aria-hidden="true" />,
    rocket: <Rocket className="h-6 w-6" aria-hidden="true" />,
  }[kind]
);

export const Process: React.FC = () => {
  const steps = [
    { n: '01', title: 'Research', desc: 'Analyze your content, audience, and competitors to find what drives clicks in your niche.', icon: 'search' as const },
    { n: '02', title: 'Concept', desc: 'Brainstorm bold ideas and create initial design sketches tailored to your brand.', icon: 'idea' as const },
    { n: '03', title: 'Design', desc: 'Craft stunning thumbnails with perfect typography, composition and color psychology.', icon: 'palette' as const },
    { n: '04', title: 'Deliver', desc: 'Provide upload-ready, high-resolution files within 24–48 hours.', icon: 'rocket' as const },
  ];

  return (
    <section id="process" className="container-px mx-auto max-w-7xl py-16 sm:py-20 md:py-28">
      <Reveal className="text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-300 mb-4">
          How It Works
        </span>
        <h2 className="text-2xl font-semibold text-white md:text-3xl">My Design Process</h2>
        <p className="mt-3 text-sm text-zinc-400 max-w-xl mx-auto">A clear, collaborative workflow from brief to delivery — so you always know what to expect.</p>
      </Reveal>

      {/* Steps grid — responsive: 1 col mobile, 2 col tablet, 4 col desktop */}
      <Reveal className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, idx) => (
          <div
            key={s.n}
            className="group relative rounded-2xl border border-white/10 bg-white/5 p-6 text-center shadow-lg shadow-black/10 transition-all duration-500 hover:scale-[1.03] hover:border-white/20 hover:bg-white/10 hover:shadow-xl hover:shadow-purple-500/10"
          >
            {/* Step number + connector line (desktop only) */}
            {idx < steps.length - 1 && (
              <div
                className="hidden lg:block absolute top-[3.25rem] left-full w-6 h-px bg-gradient-to-r from-white/20 to-transparent z-10"
                aria-hidden="true"
              />
            )}

            {/* Icon circle */}
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 text-white shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:shadow-purple-500/40">
              <StepIcon kind={s.icon} />
            </div>

            <div className="text-xs font-semibold uppercase tracking-widest text-zinc-500 group-hover:text-purple-400 transition-colors duration-300">{s.n}</div>
            <div className="mt-1 text-lg font-semibold text-white transition-transform duration-300 group-hover:scale-105">{s.title}</div>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 transition-colors duration-300 group-hover:text-zinc-300">{s.desc}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
};

export default Process;
