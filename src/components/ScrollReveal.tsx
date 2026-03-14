import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: 'fade' | 'slide' | 'scale' | 'perspective';
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  animation = 'fade',
  delay = 0,
  className = ''
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // No blur — GPU-heavy and causes jank on mobile. Use only opacity + transform.
    let fromVars: gsap.TweenVars = {};
    let toVars: gsap.TweenVars = {};

    switch (animation) {
      case 'fade':
        fromVars = { opacity: 0, y: 50 };
        toVars   = { opacity: 1, y: 0 };
        break;
      case 'slide':
        fromVars = { opacity: 0, x: -60 };
        toVars   = { opacity: 1, x: 0 };
        break;
      case 'scale':
        fromVars = { opacity: 0, scale: 0.88 };
        toVars   = { opacity: 1, scale: 1 };
        break;
      case 'perspective':
        fromVars = { opacity: 0, rotationX: 20, y: 30, transformPerspective: 1000, transformOrigin: 'center top' };
        toVars   = { opacity: 1, rotationX: 0, y: 0 };
        break;
    }

    gsap.set(element, fromVars);

    const trigger = ScrollTrigger.create({
      trigger: element,
      start: 'top 88%',
      onEnter: () => {
        gsap.to(element, {
          ...toVars,
          duration: 0.9,
          ease: 'power3.out',
          delay,
        });
      },
      once: true,
    });

    return () => {
      trigger.kill();
    };
  }, [animation, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
