'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './IntroLoader.module.css';
import { INTRO_STORAGE_KEY as STORAGE_KEY } from './intro-boot';

/* Intro screen shown once per browser session: counter 0→100, then the curtain slides up. */

const WORDS = ['APIs', 'Front-ends', 'Cloud', 'AI', 'Ready'];
const MIN_MS = 1600; // never shorter than this, so the animation reads
const MAX_MS = 5000; // never block the site longer than this
const EXIT_MS = 750 + 250 + 300; // 90→100, pause and curtain going up

type Phase = 'counting' | 'leaving' | 'done';

export default function IntroLoader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<Phase>('counting');
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    let seen = false;
    try { seen = sessionStorage.getItem(STORAGE_KEY) === '1'; } catch { /* private mode */ }
    if (html.dataset.intro === 'skip' || seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sincroniza com o sessionStorage só no navegador
      setPhase('done');
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    const start = performance.now();
    let loaded = document.readyState === 'complete';
    let finishing = false;
    let finishAt = 0;
    let raf = 0;
    const timers: ReturnType<typeof setTimeout>[] = [];

    const onLoad = () => { loaded = true; };
    if (!loaded) window.addEventListener('load', onLoad, { once: true });
    let fontsReady = false;
    (document.fonts?.ready ?? Promise.resolve()).then(() => { fontsReady = true; });

    const finish = () => {
      try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch { /* private mode */ }
      setPhase('leaving');
      timers.push(setTimeout(() => {
        setPhase('done');
        html.style.overflow = prevOverflow;
      }, reduce ? 300 : 750));
    };

    const ease = (x: number) => 1 - Math.pow(1 - x, 3);
    const tick = (now: number) => {
      const elapsed = now - start;
      // O teto conta desde o início da navegação (performance.now() parte dela),
      // não da hidratação: em rede lenta o JS chega tarde e a intro já está na tela.
      const ready = (loaded && fontsReady && elapsed >= MIN_MS) || now >= MAX_MS - EXIT_MS;
      if (!finishing) {
        // Ease toward 90% while the page loads; the last 10% waits for "ready".
        setProgress(Math.round(ease(Math.min(1, elapsed / MIN_MS)) * 90));
        if (ready) { finishing = true; finishAt = now; }
      } else {
        const k = Math.min(1, (now - finishAt) / 300);
        setProgress(90 + Math.round(10 * k));
        if (k >= 1) {
          timers.push(setTimeout(finish, reduce ? 0 : 250));
          return;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener('load', onLoad);
      html.style.overflow = prevOverflow;
    };
  }, []);

  if (phase === 'done') return null;

  const word = WORDS[Math.min(WORDS.length - 1, Math.floor(progress / 25))];

  return (
    <div
      ref={rootRef}
      className={`${styles.curtain} ${phase === 'leaving' ? styles.leaving : ''}`}
      role="status"
      aria-live="polite"
      aria-label={`Loading ${progress}%`}
    >
      <span className={styles.brand}>GABRIEL ROSSI</span>
      <span className={styles.meta}>FULLSTACK DEVELOPER — SÃO PAULO</span>

      <div className={styles.wordBlock}>
        <span className={styles.label}>NOW LOADING</span>
        <span className={styles.word}>
          {word}
          <span className={styles.dot}>.</span>
        </span>
      </div>

      <span className={styles.counter} aria-hidden="true">
        {progress}
        <span className={styles.percent}>%</span>
      </span>

      <div className={styles.track} aria-hidden="true">
        <div className={styles.bar} style={{ transform: `scaleX(${progress / 100})` }} />
      </div>
    </div>
  );
}
