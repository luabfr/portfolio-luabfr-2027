'use client';

import { useRef, type CSSProperties } from 'react';
import { gsap, registerGsap, SplitText, useIsoLayoutEffect } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import { transitionGate } from '@/lib/transition';

interface SceneHeadProps {
  kicker: string;
  title: string;
  lead: string;
}

/** Encabezado de página: título gigante que entra letra por letra, con un kicker que indica el nivel del perfil. */
export function SceneHead({ kicker, title, lead }: SceneHeadProps) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useIsoLayoutEffect(() => {
    const element = root.current;
    if (!element || reduced) return;
    registerGsap();
    let cancelled = false;
    let split: SplitText | null = null;

    const ctx = gsap.context(() => {
      split = SplitText.create(element.querySelector('.scene-title') as HTMLElement, { type: 'chars', mask: 'chars', aria: 'auto' });
      gsap.set(split.chars, { yPercent: 110 });
      gsap.set(element.querySelectorAll('.scene-kicker, .scene-lead'), { opacity: 0, y: 16 });
      void transitionGate.wait().then(() => {
        if (cancelled || !split) return;
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to(element.querySelector('.scene-kicker'), { opacity: 1, y: 0, duration: 0.5 })
          .to(split.chars, { yPercent: 0, duration: 0.9, stagger: 0.03 }, '-=0.35')
          .to(element.querySelector('.scene-lead'), { opacity: 1, y: 0, duration: 0.6, clearProps: 'transform,opacity' }, '-=0.6');
      });
    }, element);

    return () => {
      cancelled = true;
      ctx.revert();
      split?.revert();
    };
  }, [reduced]);

  return (
    <div className="scene-head" ref={root}>
      <p className="scene-kicker">{kicker}</p>
      <h1 className="scene-title" style={{ '--chars': title.length } as CSSProperties}>
        {title}
      </h1>
      <p className="scene-lead">{lead}</p>
    </div>
  );
}
