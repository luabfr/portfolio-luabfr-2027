// Coordinación entre la cortina de celdas (Shell) y la entrada de cada página.
//
// Una página nueva se monta mientras la cortina todavía la tapa. Sus animaciones de entrada deben esperar a que
// la cortina empiece a descubrirla; si no, se reproducirían sin que nadie las vea.
// Con la carga inicial o con atrás/adelante del navegador no hay cortina: `wait()` resuelve al instante.

let gate: Promise<void> | null = null;
let openGate: (() => void) | null = null;

export const transitionGate = {
  /** La cortina empieza a cubrir: las páginas que se monten deben esperar. */
  begin() {
    if (gate) return;
    gate = new Promise<void>((resolve) => {
      openGate = resolve;
    });
  },
  /** La cortina empieza a descubrir (o se canceló): las páginas pueden entrar. */
  open() {
    openGate?.();
    gate = null;
    openGate = null;
  },
  wait(): Promise<void> {
    return gate ?? Promise.resolve();
  },
};

/** Espera N cuadros de animación (para dejar que React monte la página nueva antes de seguir). */
export function afterFrames(count = 2): Promise<void> {
  return new Promise((resolve) => {
    const step = (remaining: number) => {
      if (remaining <= 0) resolve();
      else requestAnimationFrame(() => step(remaining - 1));
    };
    step(count);
  });
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
