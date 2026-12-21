'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import type { Dictionary } from '@/content/dictionary';
import { announce, clamp } from '@/lib/a11y';
import { gsap, registerGsap, useIsoLayoutEffect } from '@/lib/gsap';
import { swapLocaleInPath, locales, type Locale } from '@/lib/i18n';
import { initMotion, isReduced, toggleMotion, useReducedMotion } from '@/lib/motion';
import { routeFromPathname, routes, stripTrailingSlash, toneColors, type Tone } from '@/lib/routes';
import { sound } from '@/lib/sound';
import { afterFrames, sleep, transitionGate } from '@/lib/transition';

// Capa permanente del sitio: barra superior, pads de navegación y cortina de celdas (ADR-007 y ADR-008).

type ShellCopy = Pick<Dictionary, 'bar' | 'tools' | 'nav' | 'announce' | 'footer'>;

interface NavApi {
  navigate: (href: string, origin?: Element | null) => void;
}
const NavContext = createContext<NavApi>({ navigate: () => {} });
const useNav = () => useContext(NavContext);

/** Enlace interno: es un <a> real (sirve sin JavaScript, con clic medio y con Ctrl/Cmd), pero navega con la cortina. */
export function TLink({ href, onClick, children, ...rest }: ComponentProps<typeof Link>) {
  const { navigate } = useNav();
  const origin = useRef<Element | null>(null);
  return (
    <Link
      href={href}
      {...rest}
      onClick={(event) => {
        origin.current = event.currentTarget;
        onClick?.(event);
      }}
      onNavigate={(event) => {
        event.preventDefault();
        navigate(typeof href === 'string' ? href : (href.pathname ?? '/'), origin.current);
      }}
    >
      {children}
    </Link>
  );
}

interface ShellProps {
  locale: Locale;
  copy: ShellCopy;
  children: ReactNode;
}

const CELL_FALLBACK: Tone[] = ['cream', 'amber', 'mint', 'coral'];

export function Shell({ locale, copy, children }: ShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const curtain = useRef<HTMLDivElement>(null);
  const pads = useRef<HTMLElement>(null);

  const busy = useRef(false);
  const pathRef = useRef(pathname);
  const lastPath = useRef(pathname);
  const routeResolver = useRef<(() => void) | null>(null);
  const poppedRef = useRef(false);

  const route = routeFromPathname(pathname);
  const [soundOn, setSoundOn] = useState(false);
  const [soundBlocked, setSoundBlocked] = useState(false);

  // ---------- Arranque: movimiento, sonido y entrada de los pads ----------
  useIsoLayoutEffect(() => {
    initMotion();
    registerGsap();
  }, []);

  useEffect(() => sound.subscribe(setSoundOn), []);

  useIsoLayoutEffect(() => {
    if (isReduced() || !pads.current) return;
    const ctx = gsap.context(() => {
      // El contenedor es el propio alcance del contexto: un selector ".pads" no lo encontraría (solo busca descendientes).
      gsap.from(pads.current, { yPercent: 140, duration: 0.9, ease: 'back.out(1.3)', delay: 0.3, clearProps: 'transform' });
      gsap.fromTo('.pad-led', { opacity: 0.15 }, { opacity: 1, duration: 0.12, stagger: 0.08, repeat: 1, yoyo: true, delay: 0.7, clearProps: 'opacity' });
    }, pads);
    return () => ctx.revert();
  }, []);

  // ---------- Cambio de ruta: foco, anuncio y fin de la espera ----------
  useEffect(() => {
    pathRef.current = pathname;
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    routeResolver.current?.();
    routeResolver.current = null;

    // Con atrás/adelante el navegador restaura su posición de scroll; en cualquier otro caso se vuelve arriba.
    if (!poppedRef.current) window.scrollTo(0, 0);
    poppedRef.current = false;

    const heading = document.querySelector<HTMLElement>('main h1');
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      const text = heading.getAttribute('aria-label') ?? heading.textContent ?? '';
      announce(copy.announce.page.replace('{title}', text.trim()));
    }
  }, [pathname, copy.announce.page]);

  useEffect(() => {
    const onPop = () => {
      poppedRef.current = true;
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // ---------- Cortina de celdas ----------
  const buildCurtain = useCallback((destination: Tone) => {
    const element = curtain.current;
    if (!element) return null;
    const size = window.innerWidth < 720 ? 84 : 120;
    const cols = Math.max(4, Math.round(window.innerWidth / size));
    const rows = Math.max(4, Math.round(window.innerHeight / size));
    element.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
    element.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    // Dominan los colores del destino (tono de la página), con algunas celdas de los demás tonos.
    const palette = [destination, destination, destination, ...CELL_FALLBACK.filter((tone) => tone !== destination)];
    const cells = Array.from({ length: cols * rows }, () => {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.style.background = toneColors[palette[(Math.random() * palette.length) | 0] ?? destination];
      return cell;
    });
    element.replaceChildren(...cells);
    return { element, cells, cols, rows };
  }, []);

  const navigate = useCallback(
    async (href: string, origin?: Element | null) => {
      if (busy.current) return;
      const target = stripTrailingSlash(href.split('#')[0] ?? href);
      if (target === stripTrailingSlash(pathRef.current)) return;

      const destination = routeFromPathname(target);
      sound.page(routes.findIndex((item) => item.key === destination.key));

      if (isReduced()) {
        router.push(href);
        return;
      }
      busy.current = true;
      const built = buildCurtain(destination.tone);
      if (!built) {
        router.push(href);
        busy.current = false;
        return;
      }
      const { element, cells, cols, rows } = built;
      const stagger = { amount: 0.5, grid: [rows, cols] as [number, number], from: originIndex(origin ?? null, cols, rows) };
      element.style.display = 'grid';
      transitionGate.begin();
      let pushed = false; // ¿ya se pidió el cambio de ruta?
      let aborted = false; // el tiempo de seguridad venció: el flujo animado ya no debe continuar

      const play = (build: (timeline: gsap.core.Timeline) => void) =>
        new Promise<void>((resolve) => {
          const timeline = gsap.timeline({ onComplete: resolve });
          build(timeline);
        });

      try {
        // Seguro: si por algún motivo algo no termina, la interfaz se libera igual.
        await Promise.race([
          (async () => {
            await play((timeline) => {
              timeline.fromTo(cells, { scale: 0 }, { scale: 1.04, duration: 0.4, ease: 'power3.in', stagger });
            });
            if (aborted) return;
            const changed = new Promise<void>((resolve) => {
              routeResolver.current = resolve;
            });
            pushed = true;
            router.push(href);
            await Promise.race([changed, sleep(4000)]);
            await afterFrames(2);
            transitionGate.open();
            await play((timeline) => {
              timeline.to(cells, { scale: 0, duration: 0.45, ease: 'power3.out', stagger });
            });
          })(),
          sleep(9000),
        ]);
      } catch (error) {
        console.error('[transición] error al cambiar de página', error);
      } finally {
        aborted = true;
        // Si la animación no llegó a cubrir la pantalla (equipo muy lento o error), la navegación no se pierde.
        if (!pushed) router.push(href);
        transitionGate.open();
        routeResolver.current = null;
        gsap.killTweensOf(cells);
        element.style.display = 'none';
        element.replaceChildren();
        busy.current = false;
      }
    },
    [buildCurtain, router],
  );

  // ---------- Atajos de teclado 1 a 4 ----------
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable]')) return;
      const number = Number(event.key);
      if (number >= 1 && number <= routes.length) {
        event.preventDefault();
        const item = routes[number - 1];
        if (item) navigate(`/${locale}${item.path}`, document.querySelectorAll('.pad')[number - 1]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [locale, navigate]);

  const toggleSound = async () => {
    const ok = await sound.toggle();
    setSoundBlocked(!ok);
  };

  return (
    <NavContext.Provider value={{ navigate }}>
      <div className="site" data-tone={route.tone}>
        <header className="bar">
          <p className="bar-id">
            <TLink href={`/${locale}`} className="bar-name">
              {copy.bar.name}
            </TLink>
            <TLink href={`/${locale}/contact`} className="bar-status">
              <i className="led" aria-hidden="true" />
              {copy.bar.status}
            </TLink>
          </p>
          <div className="bar-tools">
            <button type="button" className="tool" aria-pressed={soundOn} onClick={toggleSound} disabled={soundBlocked}>
              {copy.tools.soundLabel} <b>{soundBlocked ? copy.tools.soundUnavailable : soundOn ? copy.tools.soundOn : copy.tools.soundOff}</b>
            </button>
            <button type="button" className="tool" aria-pressed={reduced} onClick={toggleMotion}>
              <span className="long">{copy.tools.motionLabel}</span>
              <span className="short">{copy.tools.motionShort}</span> <b>{reduced ? copy.tools.motionReduced : copy.tools.motionFull}</b>
            </button>
            <nav className="lang" aria-label={copy.tools.languageLabel}>
              {locales.map((code) => (
                <TLink
                  key={code}
                  href={swapLocaleInPath(pathname, code)}
                  lang={code}
                  hrefLang={code}
                  aria-current={code === locale ? 'true' : undefined}
                  aria-label={copy.tools.languageNames[code]}
                >
                  {code.toUpperCase()}
                </TLink>
              ))}
            </nav>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          {children}
        </main>

        <footer className="foot">
          <span>{copy.footer.text}</span>
          <span>{copy.footer.prototypeNote}</span>
        </footer>

        <nav className="pads" ref={pads} aria-label={copy.nav.label}>
          {routes.map((item, index) => (
            <TLink
              key={item.key}
              href={`/${locale}${item.path}`}
              className="pad"
              data-tone={item.tone}
              data-level={item.level}
              aria-current={item.key === route.key ? 'page' : undefined}
            >
              <i className="pad-led" aria-hidden="true" />
              <span className="pad-key" aria-hidden="true">
                {index + 1}
              </span>
              <span className="pad-label">{copy.nav.items[item.key]}</span>
              {item.level === 'extra' ? <span className="pad-tag">{copy.nav.extra}</span> : null}
            </TLink>
          ))}
        </nav>

        <div className="curtain" ref={curtain} aria-hidden="true" />
      </div>
    </NavContext.Provider>
  );
}

function originIndex(element: Element | null, cols: number, rows: number): number {
  if (!element) return Math.floor((cols * rows) / 2);
  const rect = element.getBoundingClientRect();
  const col = clamp(Math.floor(((rect.left + rect.width / 2) / window.innerWidth) * cols), 0, cols - 1);
  const row = clamp(Math.floor(((rect.top + rect.height / 2) / window.innerHeight) * rows), 0, rows - 1);
  return row * cols + col;
}
