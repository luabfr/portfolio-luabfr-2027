'use client';

import { useRef } from 'react';
import type { StoryStep } from '@/content/dictionary';
import { gsap, registerGsap, useIsoLayoutEffect } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import { TLink } from './Shell';

interface StoryProps {
  heading: string;
  progressLabel: string;
  steps: StoryStep[];
  cta: string;
  ctaHref: string;
}

const AMBER = '#ffb020';
const MINT = '#5df2c0';

/**
 * Historia fijada por scroll (viene del concepto B): de un token a un servo.
 * Los tres primeros pasos son del perfil principal (ámbar); el cuarto es el extra (menta) y lleva al Laboratorio.
 * No usa `pin` de ScrollTrigger: la sección es alta y su contenido es `position: sticky`, así GSAP no envuelve nodos de React.
 * Con movimiento reducido o sin JavaScript se ve como una lista (`.steps-static`).
 */
export function Story({ heading, progressLabel, steps, cta, ctaHref }: StoryProps) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useIsoLayoutEffect(() => {
    const section = root.current;
    if (!section || reduced) return;
    const { ScrollTrigger } = registerGsap();
    const q = <T extends Element>(selector: string) => section.querySelector(selector) as T;
    const qa = (selector: string) => Array.from(section.querySelectorAll<HTMLElement>(selector));

    const ctx = gsap.context(() => {
      const stage = q<HTMLElement>('.stage');
      const caps = qa('.cap');
      const ticks = qa('.rail i');
      const counter = q<HTMLElement>('.counter');
      const obj = q<HTMLElement>('.obj');
      const label = q<HTMLElement>('.obj-label');
      const tags = qa('.tt');
      const phone = q<HTMLElement>('.phone');
      const servo = q<HTMLElement>('.servo');
      const arm = q<SVGGElement>('.arm');
      const knob = q<HTMLElement>('.slider-knob');
      const fill = q<HTMLElement>('.slider-fill');
      const deg = q<HTMLElement>('.deg');
      const dot = q<SVGCircleElement>('.servo-dot');

      // El brazo gira con el atributo SVG nativo rotate(ángulo cx cy): es determinista y no depende del "svgOrigin" de GSAP,
      // que se pierde cuando ScrollTrigger invalida la línea de tiempo al refrescar.
      const servoState = { angle: -70 };
      const drawServo = () => {
        arm.setAttribute('transform', `rotate(${servoState.angle.toFixed(2)} 100 150)`);
        deg.textContent = String(Math.round(servoState.angle + 70)); // 0° a 140°
      };
      drawServo();

      // Unidad de medida del escenario: todo se dimensiona en múltiplos de U (CSS y GSAP usan la misma).
      let U = 300;
      const layout = () => {
        U = Math.max(120, Math.min(stage.clientWidth / 1.35, stage.clientHeight));
        stage.style.setProperty('--u', `${U}px`);
      };
      layout();
      ScrollTrigger.addEventListener('refreshInit', layout);

      gsap.set([obj, phone, servo, knob, ...tags], { xPercent: -50, yPercent: -50 });
      gsap.set(phone, { scale: 0.75 });
      gsap.set(servo, { scale: 0.8 });
      gsap.set(caps.slice(1), { autoAlpha: 0 });

      let step = -1;
      const setStep = (index: number) => {
        if (index === step) return;
        step = index;
        counter.textContent = String(index + 1).padStart(2, '0');
        ticks.forEach((tick, k) => {
          tick.classList.toggle('is-on', k <= index);
          tick.classList.toggle('is-extra', index === steps.length - 1 && k === steps.length - 1);
        });
      };
      setStep(0);

      const timeline = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => setStep(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
        },
      });

      // Textos: cada paso entra mientras el anterior sale.
      caps.forEach((cap, i) => {
        if (i > 0) timeline.fromTo(cap, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out' }, i);
        if (i < caps.length - 1) timeline.to(cap, { autoAlpha: 0, y: -36, duration: 0.2, ease: 'power2.in' }, i + 1 - 0.2);
      });

      // 01 → 02: el token se convierte en botón.
      timeline
        .to(tags, { opacity: 0, scale: 0.6, duration: 0.35, stagger: 0.05, ease: 'power2.in' }, 0.7)
        .to(obj, { width: () => U * 0.56, height: () => U * 0.15, borderRadius: 999, duration: 0.6, ease: 'power2.inOut' }, 0.8)
        .to(label, { opacity: 1, duration: 0.3 }, 1.15)
        // 02 → 03: el botón entra en una pantalla.
        .to(phone, { opacity: 1, scale: 1, duration: 0.6, ease: 'power2.out' }, 1.8)
        .to(obj, { y: () => U * 0.31, width: () => U * 0.36, height: () => U * 0.095, duration: 0.6, ease: 'power2.inOut' }, 1.8)
        // 03 → 04: la pantalla mueve un servo (aparece el color del extra).
        .to([phone, obj], { x: () => -U * 0.36, duration: 0.7, ease: 'power2.inOut' }, 2.8)
        .to(servo, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' }, 3.0)
        .to(fill, { width: '100%', backgroundColor: MINT, duration: 0.9, ease: 'power1.inOut' }, 3.0)
        .to(knob, { left: '100%', duration: 0.9, ease: 'power1.inOut' }, 3.0)
        .to(dot, { attr: { fill: MINT }, duration: 0.5 }, 3.0)
        .to(servoState, { angle: 70, duration: 0.9, ease: 'power1.inOut', onUpdate: drawServo }, 3.0)
        .to({}, { duration: 0.1 }, 3.9); // relleno: la línea de tiempo dura exactamente 4

      return () => ScrollTrigger.removeEventListener('refreshInit', layout);
    }, section);

    return () => ctx.revert();
  }, [reduced, steps.length]);

  return (
    <section className="story" id="story" ref={root} aria-labelledby="story-h">
      <div className="story-stick">
        <div className="story-pin">
          <div className="story-copy">
            <h2 id="story-h" className="story-h">
              {heading}
            </h2>
            <div className="caps">
              {steps.map((step, index) => (
                <article className="cap" key={step.n} data-extra={index === steps.length - 1 ? '' : undefined}>
                  <p className="cap-n">{step.n}</p>
                  <h3>{step.title}</h3>
                  <p className="cap-text">{step.text}</p>
                  {index === steps.length - 1 ? (
                    <TLink href={ctaHref} className="cap-cta">
                      {cta} →
                    </TLink>
                  ) : null}
                </article>
              ))}
            </div>
            <div className="progress" aria-hidden="true">
              <span>{progressLabel}</span> <b className="counter">01</b>
              <span>/{String(steps.length).padStart(2, '0')}</span>
              <div className="rail">
                {steps.map((step, index) => (
                  <i key={step.n} className={index === 0 ? 'is-on' : undefined} />
                ))}
              </div>
            </div>
          </div>

          <div className="stage" aria-hidden="true">
            <span className="tt tt-1">
              <i />
              color.action.primary
            </span>
            <span className="tt tt-2">radius.md</span>
            <span className="tt tt-3">space.4</span>
            <div className="phone">
              <span className="phone-cap">servo / 1</span>
              <div className="slider">
                <i className="slider-fill" />
                <i className="slider-knob" />
              </div>
              <span className="phone-read">
                <b className="deg">0</b>°
              </span>
            </div>
            <div className="obj">
              <span className="obj-label">Enviar</span>
            </div>
            <svg className="servo" viewBox="0 0 200 200" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M 26.7 123.3 A 78 78 0 0 1 173.3 123.3" strokeDasharray="2 8" opacity=".55" />
              <rect x="54" y="150" width="92" height="34" rx="8" />
              <g className="arm">
                <rect x="95" y="62" width="10" height="88" rx="5" fill="currentColor" stroke="none" />
                <circle className="servo-dot" cx="100" cy="58" r="10" fill={AMBER} stroke="none" />
              </g>
              <circle cx="100" cy="150" r="12" fill="currentColor" stroke="none" />
            </svg>
          </div>
        </div>

        <div className="steps-static">
          <h2 className="story-h">{heading}</h2>
          <ol>
            {steps.map((step, index) => (
              <li key={step.n} data-extra={index === steps.length - 1 ? '' : undefined}>
                <p className="cap-n">{step.n}</p>
                <h3>{step.title}</h3>
                <p className="cap-text">{step.text}</p>
                {index === steps.length - 1 ? (
                  <TLink href={ctaHref} className="cap-cta">
                    {cta} →
                  </TLink>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
