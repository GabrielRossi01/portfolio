"use client";

import { useEffect, useRef } from "react";
import styles from "./CustomCursor.module.css";

/* Cursor personalizado: o ponto acompanha o mouse sem atraso e o anel vem
   atrás, suavizado. Só liga com mouse (hover + ponteiro fino); no touch e
   nos campos de texto o cursor nativo continua. */

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const ROOT_CLASS = "custom-cursor";
const INTERACTIVE =
  'a, button, [role="button"], label, summary, select, [tabindex]:not([tabindex="-1"]), input[type="button"], input[type="submit"], input[type="checkbox"], input[type="radio"]';
const TEXT_FIELD =
  'textarea, [contenteditable=""], [contenteditable="true"], input:not([type="button"], [type="submit"], [type="checkbox"], [type="radio"], [type="range"], [type="color"], [type="file"])';
// fração da distância que o anel percorre a cada quadro de 60 fps
const FOLLOW = 0.18;

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const html = document.documentElement;
    const fine = window.matchMedia(FINE_POINTER);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let enabled = false;
    let visible = false;
    let x = 0;
    let y = 0;
    let rx = 0;
    let ry = 0;
    let raf = 0;
    let last = 0;

    const place = (el: HTMLElement, px: number, py: number) => {
      el.style.transform = `translate3d(${px}px, ${py}px, 0) translate(-50%, -50%)`;
    };

    const setState = (key: string, on: boolean) => {
      if (on) dot.parentElement!.dataset[key] = "";
      else delete dot.parentElement!.dataset[key];
    };

    // o anel anda em direção ao ponto; o loop para sozinho quando ele chega
    const tick = (now: number) => {
      const dt = last ? Math.min(64, now - last) : 16.7;
      last = now;
      const k = reduce.matches ? 1 : 1 - Math.pow(1 - FOLLOW, dt / 16.7);
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      place(ring, rx, ry);
      if (Math.abs(x - rx) < 0.1 && Math.abs(y - ry) < 0.1) {
        rx = x;
        ry = y;
        place(ring, rx, ry);
        raf = 0;
        last = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const show = (on: boolean) => {
      if (visible === on) return;
      visible = on;
      setState("visible", on);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") {
        show(false);
        return;
      }
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        // primeira aparição: o anel nasce no lugar certo, sem vir deslizando
        rx = x;
        ry = y;
        place(ring, rx, ry);
        show(true);
      }
      place(dot, x, y);
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      if (!target?.closest) return;
      setState("text", Boolean(target.closest(TEXT_FIELD)));
      setState("hover", Boolean(target.closest(INTERACTIVE)));
    };

    const onDown = () => setState("pressed", true);
    const onUp = () => setState("pressed", false);
    // saiu da janela: some até o mouse voltar
    const onOut = (e: PointerEvent) => {
      if (!e.relatedTarget) show(false);
    };

    const enable = () => {
      if (enabled) return;
      enabled = true;
      html.classList.add(ROOT_CLASS);
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerover", onOver, { passive: true });
      document.addEventListener("pointerout", onOut, { passive: true });
      window.addEventListener("pointerdown", onDown, { passive: true });
      window.addEventListener("pointerup", onUp, { passive: true });
      window.addEventListener("blur", onUp);
    };

    const disable = () => {
      if (!enabled) return;
      enabled = false;
      html.classList.remove(ROOT_CLASS);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("blur", onUp);
      cancelAnimationFrame(raf);
      raf = 0;
      show(false);
    };

    // liga e desliga se o tipo de ponteiro mudar (ex.: mouse num tablet)
    const sync = () => (fine.matches ? enable() : disable());
    sync();
    fine.addEventListener("change", sync);

    return () => {
      fine.removeEventListener("change", sync);
      disable();
    };
  }, []);

  return (
    <div className={styles.cursor} aria-hidden="true">
      <div ref={ringRef} className={styles.ring} />
      <div ref={dotRef} className={styles.dot} />
    </div>
  );
}
