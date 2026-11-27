"use client";

import { useEffect, useRef } from "react";

export default function MagneticCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduceMotion.matches) return;

    const node = cursor.current;
    if (!node) return;
    let frame = 0;
    let x = -100;
    let y = -100;
    let targetX = x;
    let targetY = y;

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(render);
    };
    const render = () => {
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      node.style.transform = `translate3d(${x}px, ${y}px, 0)`;

      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((target) => {
        if (target instanceof HTMLButtonElement && target.disabled) return;
        const rect = target.getBoundingClientRect();
        const dx = targetX - (rect.left + rect.width / 2);
        const dy = targetY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy);
        const influence = Math.max(0, 1 - distance / 150);
        target.style.setProperty("--magnetic-x", `${dx * 0.16 * influence}px`);
        target.style.setProperty("--magnetic-y", `${dy * 0.16 * influence}px`);
      });

      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.4 ? window.requestAnimationFrame(render) : 0;
    };
    const over = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      node.classList.toggle("is-active", Boolean(target?.closest("[data-magnetic]")));
    };
    const leave = () => {
      targetX = -200;
      targetY = -200;
      node.classList.remove("is-active");
      if (!frame) frame = window.requestAnimationFrame(render);
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointerleave", leave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointerleave", leave);
      if (frame) window.cancelAnimationFrame(frame);
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((target) => {
        target.style.setProperty("--magnetic-x", "0px");
        target.style.setProperty("--magnetic-y", "0px");
      });
    };
  }, []);

  return <div className="magnetic-cursor" ref={cursor} aria-hidden="true"><span /></div>;
}
