"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";

const HeroScene = dynamic(() => import("@/components/HeroScene"), { ssr: false, loading: () => null });
type DeviceNavigator = Navigator & { deviceMemory?: number };

export default function HeroArt() {
  const stage = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [lowPower, setLowPower] = useState(false);
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    const device = navigator as DeviceNavigator;
    const memoryFallback = device.deviceMemory !== undefined && device.deviceMemory <= 2;
    const threadFallback = (navigator.hardwareConcurrency || 8) <= 2;
    const testCanvas = document.createElement("canvas");
    const webglFallback = !testCanvas.getContext("webgl2") && !testCanvas.getContext("webgl");
    const fallback = reduced.matches || memoryFallback || threadFallback || webglFallback;
    setLowPower(fallback);
    setLite(coarse.matches || (device.deviceMemory !== undefined && device.deviceMemory <= 4));
    if (fallback) return;

    const node = stage.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setReady(entry.isIntersecting), { rootMargin: "180px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero-art" ref={stage} aria-hidden="true">
      <div className="hero-art-glow" />
      <svg className="hero-art-static" viewBox="0 0 620 620" fill="none" role="presentation">
        <circle cx="310" cy="310" r="232" stroke="currentColor" strokeOpacity=".14" strokeDasharray="2 8" />
        <circle cx="310" cy="310" r="187" stroke="currentColor" strokeOpacity=".25" />
        <path d="M310 112 450 170v111c0 103-54 171-140 220-86-49-140-117-140-220V170l140-58Z" stroke="currentColor" strokeWidth="1.4" />
        <path d="M310 154 410 196v83c0 74-36 124-100 163-64-39-100-89-100-163v-83l100-42Z" stroke="currentColor" strokeOpacity=".32" />
        <path d="m248 313 43 43 83-94" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M112 310h64m268 0h64M310 78v48m0 268v48" stroke="currentColor" strokeOpacity=".42" />
        <circle cx="310" cy="78" r="4" fill="currentColor" /><circle cx="508" cy="310" r="4" fill="currentColor" />
        <circle cx="310" cy="542" r="4" fill="currentColor" /><circle cx="112" cy="310" r="4" fill="currentColor" />
      </svg>
      {!lowPower && ready && <HeroScene lite={lite} />}
      <div className="hero-art-caption"><span>{site.copy.heroArtCaption[0]}</span><span>{site.copy.heroArtCaption[1]}</span></div>
      <div className="hero-art-coordinate">{site.copy.heroArtCoordinate}</div>
    </div>
  );
}
