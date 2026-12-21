'use client';

import { useRef } from 'react';
import { clamp, lerp } from '@/lib/a11y';
import { gsap, registerGsap, SplitText, useIsoLayoutEffect } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import { transitionGate } from '@/lib/transition';

interface HeroProps {
  firstName: string;
  lastName: string;
  tagline: string;
  rolesLabel: string;
  roles: string[];
  extraLabel: string;
  extras: string[];
  hint: string;
  cue: string;
}

/** Portada: el nombre es un «fader» tipográfico (peso y ancho siguen al puntero). Roles principales arriba, extras abajo y más tenues. */
export function Hero({ firstName, lastName, tagline, rolesLabel, roles, extraLabel, extras, hint, cue }: HeroProps) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useIsoLayoutEffect(() => {
    const element = root.current;
    if (!element) return;
    registerGsap();
    if (reduced) return;

    let cancelled = false;
    const splits: SplitText[] = [];
    let tick: ((time: number) => void) | null = null;
    let observer: IntersectionObserver | null = null;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const lines = Array.from(element.querySelectorAll<HTMLElement>('.name-line'));
      const nameSplits = lines.map((line) => SplitText.create(line, { type: 'chars', charsClass: 'char', aria: 'none' }));
      const taglineSplit = SplitText.create(element.querySelector('.tagline') as HTMLElement, { type: 'lines', mask: 'lines', autoSplit: true });
      splits.push(...nameSplits, taglineSplit);
      const chars = nameSplits.flatMap((split) => split.chars as HTMLElement[]);

      // Estado inicial: todo oculto hasta que termine la cortina.
      gsap.set(chars, { yPercent: 118 });
      gsap.set(taglineSplit.lines, { yPercent: 110 });
      const rest = element.querySelectorAll('.roles li, .roles-extra, .hint, .cue');
      gsap.set(rest, { y: 14, opacity: 0 });

      // ---------- Fader ----------
      const state = chars.map(() => 0);
      const pointer = { x: 0, y: 0, last: -1e9, inside: false };
      let radius = Math.max(140, window.innerWidth * 0.16);
      const smooth = (x: number) => x * x * (3 - 2 * x);

      tick = (time: number) => {
        // Cuando la historia ya cubrió la portada no hay nada que animar (evita leer rects de 15 letras por frame).
        if (window.scrollY > window.innerHeight * 1.02) return;
        const now = performance.now();
        const live = pointer.inside && now - pointer.last < 1400;
        const mobile = window.innerWidth < 720;
        const baseStretch = mobile ? 85 : 70;
        const maxStretch = mobile ? 115 : 140;
        const rects = chars.map((el) => el.getBoundingClientRect()); // todas las lecturas juntas, antes de escribir
        const values = chars.map((_, index) => {
          const rect = rects[index];
          if (!rect) return 0;
          let target = 0;
          if (live) {
            const dx = pointer.x - (rect.left + rect.width / 2);
            const dy = (pointer.y - (rect.top + rect.height / 2)) * 0.55;
            target = smooth(clamp(1 - Math.hypot(dx, dy) / radius, 0, 1));
          } else {
            target = (0.5 + 0.5 * Math.sin(time * 1.5 - index * 0.6)) * 0.5;
          }
          state[index] = lerp(state[index] ?? 0, target, 0.14);
          return state[index] ?? 0;
        });
        chars.forEach((el, index) => {
          const value = values[index] ?? 0;
          el.style.fontWeight = String(Math.round(300 + 600 * value));
          el.style.fontStretch = `${(baseStretch + (maxStretch - baseStretch) * value).toFixed(1)}%`;
        });
      };

      const onMove = (event: PointerEvent) => {
        pointer.x = event.clientX;
        pointer.y = event.clientY;
        pointer.last = performance.now();
        pointer.inside = true;
      };
      const onLeave = () => {
        pointer.inside = false;
      };
      const onResize = () => {
        radius = Math.max(140, window.innerWidth * 0.16);
      };
      element.addEventListener('pointermove', onMove);
      element.addEventListener('pointerleave', onLeave);
      window.addEventListener('resize', onResize);
      cleanups.push(() => {
        element.removeEventListener('pointermove', onMove);
        element.removeEventListener('pointerleave', onLeave);
        window.removeEventListener('resize', onResize);
      });

      // El fader solo corre mientras la portada está a la vista.
      let running = false;
      const setRunning = (value: boolean) => {
        if (!tick || value === running) return;
        running = value;
        if (value) gsap.ticker.add(tick);
        else gsap.ticker.remove(tick);
      };
      observer = new IntersectionObserver(([entry]) => setRunning(Boolean(entry?.isIntersecting)), { threshold: 0.05 });
      observer.observe(element);
      cleanups.push(() => setRunning(false));

      // ---------- La portada se aleja mientras la historia la cubre ----------
      gsap.to(element.querySelector('.hero-inner'), {
        scale: 0.92,
        opacity: 0.3,
        ease: 'none',
        scrollTrigger: { trigger: element, start: 'top top', end: 'bottom top', scrub: true },
      });

      // ---------- Entrada ----------
      void transitionGate.wait().then(() => {
        if (cancelled) return;
        gsap
          .timeline({ defaults: { ease: 'expo.out' } })
          .to(chars, { yPercent: 0, duration: 1.1, stagger: { each: 0.035, from: 'center' } })
          .to(taglineSplit.lines, { yPercent: 0, duration: 0.9, stagger: 0.1 }, '-=0.7')
          .to(rest, { y: 0, opacity: 1, duration: 0.6, stagger: 0.06, clearProps: 'transform,opacity' }, '-=0.6');
      });
    }, element);

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      observer?.disconnect();
      if (tick) gsap.ticker.remove(tick);
      ctx.revert();
      splits.forEach((split) => split.revert());
    };
  }, [reduced]);

  return (
    <section className="hero" ref={root} aria-labelledby="name">
      <div className="hero-inner">
        <h1 className="name" id="name" aria-label={`${firstName} ${lastName}`}>
          <span className="name-line" aria-hidden="true">
            {firstName.toUpperCase()}
          </span>
          <span className="name-line" aria-hidden="true">
            {lastName.toUpperCase()}
          </span>
        </h1>
        <div className="hero-foot">
          <p className="tagline">{tagline}</p>
          <div className="roles-wrap">
            <ul className="roles" aria-label={rolesLabel}>
              {roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <p className="roles-extra">
              <span>{extraLabel}</span> {extras.join(', ')}
            </p>
          </div>
        </div>
        <p className="hint">{hint}</p>
        <p className="cue" aria-hidden="true">
          {cue} <span>↓</span>
        </p>
      </div>
    </section>
  );
}
