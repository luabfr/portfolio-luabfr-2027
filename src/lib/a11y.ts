// Utilidades de accesibilidad para el cliente.

/** Anuncia un texto a lectores de pantalla mediante una región aria-live educada. */
export function announce(text: string) {
  let region = document.getElementById('live-region');
  if (!region) {
    region = document.createElement('p');
    region.id = 'live-region';
    region.className = 'sr-only';
    region.setAttribute('aria-live', 'polite');
    document.body.append(region);
  }
  region.textContent = '';
  // El salto de tarea hace que el lector detecte el cambio incluso si el texto se repite.
  const target = region;
  setTimeout(() => {
    target.textContent = text;
  }, 50);
}

export const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;
