// Sonido opcional. Apagado por defecto: el contexto de audio se crea recién al activarlo con un gesto de la persona.

const NOTES = [261.63, 329.63, 392.0, 523.25]; // do, mi, sol, do (pentatónica simple)

type Listener = (enabled: boolean) => void;

let context: AudioContext | null = null;
let enabled = false;
const listeners = new Set<Listener>();

export const sound = {
  get enabled() {
    return enabled;
  },
  subscribe(listener: Listener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  /** Devuelve false si el navegador no tiene audio o no pudo iniciarlo. */
  async toggle(): Promise<boolean> {
    if (enabled) {
      set(false);
      return true;
    }
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return false;
    try {
      context ??= new Ctor();
      await context.resume();
      set(true);
      sound.note(NOTES[0] ?? 261.63, 0.18);
      return true;
    } catch (error) {
      console.warn('[sonido] no se pudo iniciar el audio', error);
      set(false);
      return false;
    }
  },
  /** Nota de la escala según el índice de página. */
  page(index: number) {
    sound.note(NOTES[index % NOTES.length] ?? 261.63, 0.28);
  },
  note(frequency: number, duration = 0.22, type: OscillatorType = 'triangle', volume = 0.11) {
    if (!enabled || !context) return;
    try {
      const t = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(volume, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(t);
      oscillator.stop(t + duration + 0.05);
    } catch (error) {
      console.warn('[sonido] error al reproducir', error);
    }
  },
};

function set(value: boolean) {
  enabled = value;
  listeners.forEach((listener) => listener(value));
}
