// Modo de movimiento: completo o reducido.
// Fuente de verdad: el atributo `data-motion` de <html>, que fija un script en línea antes del primer pintado
// (preferencia del sistema o botón manual). Así no hay parpadeo ni desajuste de hidratación.

import { useSyncExternalStore } from 'react';
import { MOTION_STORAGE_KEY } from './motion-script';

export type MotionMode = 'full' | 'reduced';

export { MOTION_STORAGE_KEY };

const listeners = new Set<(reduced: boolean) => void>();
let started = false;

function readManual(): MotionMode | null {
  try {
    const value = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return value === 'full' || value === 'reduced' ? value : null;
  } catch {
    // El almacenamiento puede estar bloqueado (modo privado, políticas): se usa solo la preferencia del sistema.
    return null;
  }
}

function systemPrefersReduced(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** true si hay que reducir el movimiento. En el servidor devuelve false (no se usa para renderizar HTML). */
export function isReduced(): boolean {
  if (typeof document === 'undefined') return false;
  const attribute = document.documentElement.getAttribute('data-motion');
  if (attribute === 'reduced') return true;
  if (attribute === 'full') return false;
  return (readManual() ?? (systemPrefersReduced() ? 'reduced' : 'full')) === 'reduced';
}

function apply(mode: MotionMode) {
  document.documentElement.setAttribute('data-motion', mode);
  listeners.forEach((callback) => callback(mode === 'reduced'));
}

/** Fija el modo vigente en <html> (hace falta repetirlo: el modo estricto de React lo borra al remontar en desarrollo). */
export function initMotion() {
  if (typeof window === 'undefined') return;
  apply((readManual() ?? (systemPrefersReduced() ? 'reduced' : 'full')) as MotionMode);
  if (started) return;
  started = true;
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => {
    // Un cambio del sistema solo manda si la persona no eligió a mano.
    if (!readManual()) apply(systemPrefersReduced() ? 'reduced' : 'full');
  });
}

export function toggleMotion() {
  const next: MotionMode = isReduced() ? 'full' : 'reduced';
  try {
    window.localStorage.setItem(MOTION_STORAGE_KEY, next);
  } catch {
    // Sin persistencia: el cambio vale solo para esta visita.
  }
  apply(next);
}

export function subscribeMotion(callback: (reduced: boolean) => void): () => void {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

/** Hook: se vuelve a renderizar cuando cambia el modo. */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(
    (onChange) => subscribeMotion(onChange),
    isReduced,
    () => false,
  );
}
