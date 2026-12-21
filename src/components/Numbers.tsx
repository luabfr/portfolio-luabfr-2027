'use client';

import { useRef } from 'react';
import type { NumberItem } from '@/content/dictionary';
import { gsap, registerGsap, useIsoLayoutEffect } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';

interface NumbersProps {
  title: string;
  items: NumberItem[];
  locale: string;
}

/** Resultados con cifras grandes. El conteo es un detalle: el HTML ya trae el texto final (lectores de pantalla, buscadores y movimiento reducido). */
export function Numbers({ title, items, locale }: NumbersProps) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useIsoLayoutEffect(() => {
    const section = root.current;
    if (!section || reduced) return;
    const { ScrollTrigger } = registerGsap();
    const ctx = gsap.context(() => {
      section.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
        const index = Number(element.dataset.count);
        const spec = items[index]?.count;
        if (!spec) return;
        const format = new Intl.NumberFormat(locale, { minimumFractionDigits: spec.decimals, maximumFractionDigits: spec.decimals });
        const state = { value: 0 };
        const write = () => {
          element.textContent = `${spec.prefix ?? ''}${format.format(state.value)}${spec.suffix ?? ''}`;
        };
        write();
        ScrollTrigger.create({
          trigger: element,
          start: 'top 88%',
          once: true,
          onEnter: () => {
            gsap.to(state, { value: spec.to, duration: 1.4, ease: 'power3.out', onUpdate: write, onComplete: write });
          },
        });
      });
      gsap.from(section.querySelectorAll('.number'), {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: section, start: 'top 82%', once: true },
      });
    }, section);
    return () => {
      ctx.revert();
      // Restaura el texto final si se interrumpió el conteo.
      section.querySelectorAll<HTMLElement>('[data-count]').forEach((element) => {
        const index = Number(element.dataset.count);
        element.textContent = items[index]?.display ?? element.textContent;
      });
    };
  }, [reduced, items, locale]);

  return (
    <section className="numbers" ref={root} aria-labelledby="numbers-h">
      <h2 id="numbers-h" className="block-h">
        {title}
      </h2>
      <ul className="numbers-grid">
        {items.map((item, index) => (
          <li className="number" key={item.label}>
            <b className="number-value" data-count={item.count ? index : undefined} suppressHydrationWarning>
              {item.display}
            </b>
            <span className="number-label">{item.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
