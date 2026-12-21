// Registro único de GSAP y de sus plugins. Solo se usa desde componentes de cliente.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useEffect, useLayoutEffect } from 'react';

let registered = false;

export function registerGsap() {
  if (!registered && typeof window !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger, SplitText);
    // Solo para pruebas automáticas: con pocos cuadros por segundo GSAP "suaviza" los saltos y la animación se arrastra.
    // `?nolag` la hace avanzar por reloj. No afecta el uso normal.
    if (new URLSearchParams(window.location.search).has('nolag')) gsap.ticker.lagSmoothing(0);
    registered = true;
  }
  return { gsap, ScrollTrigger, SplitText };
}

/**
 * Efecto de diseño en el cliente y efecto común en el servidor.
 * Se usa para crear animaciones: su limpieza corre antes de que React quite el DOM,
 * lo que evita que queden nodos envueltos por GSAP.
 */
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export { gsap, ScrollTrigger, SplitText };
