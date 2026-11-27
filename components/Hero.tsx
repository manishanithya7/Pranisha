"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/site";
import HeroArt from "@/components/HeroArt";

gsap.registerPlugin(ScrollTrigger);

const nameVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.16 } },
};
const letterVariants = {
  hidden: { y: "105%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useGSAP(() => {
    const section = root.current;
    if (!section) return;
    const media = gsap.matchMedia();
    const bindLayer = (selector: string, vars: { xPercent?: number; yPercent: number }) => {
      const element = section.querySelector<HTMLElement>(selector);
      if (!element) return;
      gsap.to(element, {
        ...vars,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: 0.65 },
      });
    };

    media.add("(min-width: 681px) and (prefers-reduced-motion: no-preference)", () => {
      bindLayer(".hero-grid-plane", { yPercent: 22, xPercent: -2 });
      bindLayer(".hero-gridline", { yPercent: 14 });
      bindLayer(".hero-parallax-particles", { yPercent: 35, xPercent: 2 });
      bindLayer(".hero-copy-layer", { yPercent: -13 });
      bindLayer(".hero-art", { yPercent: -5 });
    });
    media.add("(max-width: 680px) and (prefers-reduced-motion: no-preference)", () => {
      bindLayer(".hero-grid-plane", { yPercent: 8 });
      bindLayer(".hero-parallax-particles", { yPercent: 12 });
    });
    return () => media.revert();
  }, { scope: root, dependencies: [] });

  return (
    <section className="hero-section page-gutter" id="top" aria-labelledby="hero-title" ref={root}>
      <div className="hero-grid-plane" aria-hidden="true" />
      <div className="hero-parallax-particles" aria-hidden="true" />
      <div className="hero-gridline" aria-hidden="true" />
      <HeroArt />
      <div className="hero-copy-layer">
        <div className="hero-content" data-reveal>
          <p className="eyebrow hero-eyebrow"><span className="status-dot" />{site.role}</p>
          <motion.h1
            id="hero-title"
            className="hero-title"
            aria-label={site.name}
            variants={nameVariants}
            initial={reduced ? "visible" : "hidden"}
            animate="visible"
          >
            <span className="hero-title-mask" aria-hidden="true">
              {site.name.split("").map((character, index) => (
                <motion.span aria-hidden="true" className={character === " " ? "hero-space" : "hero-letter"} variants={letterVariants} key={`${character}-${index}`}>
                  {character === " " ? "\u00a0" : character}
                </motion.span>
              ))}
            </span>
          </motion.h1>
          <p className="hero-kicker">{site.tagline}</p>
          <p className="hero-description">{site.valueLine}</p>
          <div className="availability-pill"><span className="availability-pulse" />{site.availability}</div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects" data-magnetic>{site.copy.viewWork}<span aria-hidden="true">↘</span></a>
            <a className="button button-quiet" href="#contact" data-magnetic>{site.copy.letsTalk}<span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-meta">
            {site.copy.heroMeta.map((label, index) => <span key={label}><b>0{index + 1}</b> / {label}</span>)}
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#about"><span className="scroll-cue-line" /><span>{site.copy.scroll}</span></a>
      <div className="hero-side-note" aria-hidden="true">{site.copy.heroSideNote} {site.name.toUpperCase()}</div>
    </section>
  );
}
