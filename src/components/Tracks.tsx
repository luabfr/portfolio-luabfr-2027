'use client';

import { useId, useRef, useState } from 'react';
import { gsap, registerGsap, useIsoLayoutEffect } from '@/lib/gsap';
import { useReducedMotion } from '@/lib/motion';
import { sound } from '@/lib/sound';
import { transitionGate } from '@/lib/transition';
import { ParticleSketch } from './ParticleSketch';

export interface TrackView {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  details: string;
  tags: string[];
  link?: { href: string; label: string };
  /** Imagen del caso (ya con el basePath aplicado). Sin ella, la fila conserva el medidor decorativo. */
  visual?: { src: string; alt: string };
  /** Cifra destacada, visible con el caso cerrado. */
  metric?: { value: string; label: string };
  sketch?: boolean;
  /** Perfiles a los que pertenece (para el filtro). Sin valor, siempre se muestra. */
  lenses?: string[];
}

/** Proporción de las imágenes (16:10). Reserva el espacio antes de que carguen; el CSS recorta cualquier otra proporción. */
const IMAGE_WIDTH = 960;
const IMAGE_HEIGHT = 600;
/** Las primeras filas se ven sin hacer scroll: se cargan de inmediato; el resto, al acercarse. */
const EAGER_IMAGES = 2;

export interface LensOption {
  key: string;
  label: string;
}

interface TracksProps {
  items: TrackView[];
  /** Filtro opcional por perfil. */
  lens?: { label: string; options: LensOption[] };
  sketch?: { label: string; caption: string };
}

/** Lista de pistas que se expanden en el lugar (una abierta por vez). El panel es CSS puro: la altura se anima con grid-template-rows. */
export function Tracks({ items, lens, sketch }: TracksProps) {
  const baseId = useId();
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const [activeLens, setActiveLens] = useState<string>(lens?.options[0]?.key ?? 'all');

  const isShown = (item: TrackView) => !lens || activeLens === lens.options[0]?.key || !item.lenses || item.lenses.includes(activeLens);
  const shown = items.filter(isShown);

  const choose = (key: string) => {
    setActiveLens(key);
    // Si la pista abierta queda fuera del filtro, se cierra.
    const target = items.find((item) => item.id === openId);
    if (target && lens && key !== lens.options[0]?.key && target.lenses && !target.lenses.includes(key)) setOpenId(null);
  };

  const toggle = (id: string) => {
    const opening = openId !== id;
    setOpenId(opening ? id : null);
    if (opening) sound.note(880, 0.06, 'square', 0.035);
  };

  useIsoLayoutEffect(() => {
    const element = root.current;
    if (!element || reduced) return;
    registerGsap();
    let cancelled = false;
    const ctx = gsap.context(() => {
      const tracks = element.querySelectorAll('.track');
      gsap.set(tracks, { y: 30, opacity: 0 });
      void transitionGate.wait().then(() => {
        if (cancelled) return;
        gsap.to(tracks, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'expo.out', delay: 0.35, clearProps: 'transform,opacity' });
      });
    }, element);
    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [reduced]);

  return (
    <div className="tracks-wrap" ref={root}>
      {lens ? (
        <div className="lens" role="group" aria-label={lens.label}>
          {lens.options.map((option) => (
            <button key={option.key} type="button" className="lens-btn" aria-pressed={activeLens === option.key} onClick={() => choose(option.key)}>
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="tracks">
        {items.map((item) => {
          const open = openId === item.id;
          const index = shown.indexOf(item);
          const buttonId = `${baseId}-b-${item.id}`;
          const panelId = `${baseId}-p-${item.id}`;
          // Se usa el orden completo (no el filtrado): las filas ocultas por el filtro no deben cargar su imagen de inmediato.
          const loading = items.indexOf(item) < EAGER_IMAGES ? 'eager' : 'lazy';
          return (
            <article className="track" key={item.id} data-open={open ? '' : undefined} data-visual={item.visual ? '' : undefined} hidden={!isShown(item)}>
              <h3>
                <button type="button" className="track-btn" id={buttonId} aria-expanded={open} aria-controls={panelId} onClick={() => toggle(item.id)}>
                  <span className="track-n" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.visual ? (
                    <span className="track-thumb" aria-hidden="true">
                      {/* Decorativa: el título del botón ya nombra el caso. */}
                      <img src={item.visual.src} alt="" width={IMAGE_WIDTH} height={IMAGE_HEIGHT} loading={loading} decoding="async" />
                    </span>
                  ) : null}
                  <span className="track-title">{item.title}</span>
                  <span className="track-meta">
                    <span className="track-sum">{item.summary}</span>
                    {item.metric ? (
                      <span className="track-metric">
                        <b>{item.metric.value}</b>{' '}
                        <span>{item.metric.label}</span>
                      </span>
                    ) : null}
                  </span>
                  {item.visual ? null : (
                    <span className="meter" aria-hidden="true">
                      {Array.from({ length: 8 }, (_, bar) => (
                        <i key={bar} />
                      ))}
                    </span>
                  )}
                  <span className="track-plus" aria-hidden="true" />
                </button>
              </h3>
              <div className="track-panel" id={panelId} role="region" aria-labelledby={buttonId} inert={!open}>
                <div className="track-clip">
                  <div className="track-inner">
                    <div className="track-body">
                      <p className="kicker">{item.kicker}</p>
                      <p>{item.details}</p>
                      <ul className="tags">
                        {item.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      {item.link ? (
                        <a className="track-link" href={item.link.href} target="_blank" rel="noopener noreferrer">
                          {item.link.label} ↗
                        </a>
                      ) : null}
                    </div>
                    {item.visual ? (
                      <figure className="track-aside track-visual">
                        <img src={item.visual.src} alt={item.visual.alt} width={IMAGE_WIDTH} height={IMAGE_HEIGHT} loading="lazy" decoding="async" />
                      </figure>
                    ) : null}
                    {item.sketch && sketch ? <ParticleSketch active={open} label={sketch.label} caption={sketch.caption} /> : null}
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
