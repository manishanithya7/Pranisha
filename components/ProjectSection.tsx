"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/data/site";
import type { FeaturedRepo } from "@/lib/github";

gsap.registerPlugin(ScrollTrigger);

export default function ProjectSection({ projects }: { projects: FeaturedRepo[] }) {
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<FeaturedRepo | null>(null);
  const copy = site.copy;
  const caseStudy = site.projects.caseStudy;

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 960px) and (prefers-reduced-motion: no-preference)", () => {
      const rail = track.current;
      const frame = viewport.current;
      const panel = section.current;
      if (!rail || !frame || !panel) return;
      const distance = () => Math.max(0, rail.scrollWidth - frame.clientWidth);
      const tween = gsap.to(rail, {
        x: () => -distance(), ease: "none",
        scrollTrigger: {
          trigger: panel, start: "top top+=78", end: () => `+=${Math.max(distance(), 1)}`,
          pin: panel, scrub: 0.8, anticipatePin: 1, invalidateOnRefresh: true,
        },
      });
      return () => tween.scrollTrigger?.kill();
    });
    return () => media.revert();
  }, { scope: section, dependencies: [projects.length] });

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 5;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -5;
    event.currentTarget.style.setProperty("--tilt-x", `${y}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${x}deg`);
    event.currentTarget.style.setProperty("--glare-x", `${((event.clientX - rect.left) / rect.width) * 100}%`);
    event.currentTarget.style.setProperty("--glare-y", `${((event.clientY - rect.top) / rect.height) * 100}%`);
  };
  const resetTilt = (event: PointerEvent<HTMLElement>) => {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  };

  const firstNumber = projects[0]?.number ?? "00";
  const lastNumber = projects[projects.length - 1]?.number ?? "00";

  return (
    <section className="section-shell page-gutter projects-section" id="projects" ref={section} aria-labelledby="projects-title">
      <div className="section-index" aria-hidden="true"><span>02</span><i />{copy.sectionLabels.projects}</div>
      <div className="projects-heading" data-reveal>
        <div>
          <p className="eyebrow">{copy.projectsEyebrow}</p>
          <h2 className="section-title" id="projects-title">{copy.projectsTitle}</h2>
          <p className="section-lede">{copy.projectsIntro}</p>
        </div>
        <a className="text-link" href={site.github.profileUrl} target="_blank" rel="noreferrer">{copy.browseGithub} <span aria-hidden="true">↗</span></a>
      </div>
      <div className="project-rail-hint"><span>{firstNumber} — {lastNumber}</span><span>{copy.projectRailHint} <b aria-hidden="true">→</b></span></div>
      <div className="projects-viewport" ref={viewport} tabIndex={0} aria-label={copy.projectRailAria}>
        <div className="projects-track" ref={track}>
          {projects.map((project) => (
            <article className="project-card" key={project.name} onPointerMove={tilt} onPointerLeave={resetTilt} style={{ "--project-index": `0${project.number}` } as CSSProperties}>
              <div className="project-card__top"><span>{project.number} / {copy.repositoryLabel}</span><span className="project-card__target" aria-hidden="true">↗</span></div>
              <button className="project-card__open" type="button" onClick={() => setSelected(project)} aria-label={`${copy.openCaseStudy}: ${project.name}`}>
                <span className="project-card__monogram" aria-hidden="true">{project.name.slice(0, 2).toUpperCase()}</span>
                <span className="project-card__name">{project.name.replaceAll("-", " ")}</span>
                <span className="project-card__summary">{project.description || project.focus}</span>
                <span className="project-card__action">{copy.openCaseStudy}<span aria-hidden="true">↗</span></span>
              </button>
              <div className="project-card__bottom">
                <span className="tech-chip">{project.language || caseStudy.languageFallback}</span>
                <a href={project.htmlUrl} target="_blank" rel="noreferrer" aria-label={`${copy.githubLabel}: ${project.name}`}>{copy.githubLabel} <span aria-hidden="true">↗</span></a>
              </div>
              <div className="project-card__art" data-variant={project.number} aria-hidden="true"><ProjectSchematic project={project} /></div>
            </article>
          ))}
        </div>
      </div>
      <div className="ctf-note" data-reveal>
        <div><span className="eyebrow">{copy.securityNotesEyebrow}</span><h3>{site.projects.ctf.title}</h3></div>
        <p>{site.projects.ctf.body}</p>
        {site.projects.ctf.link ? <a className="text-link" href={site.projects.ctf.link} target="_blank" rel="noreferrer">{site.projects.ctf.linkLabel} ↗</a> : <span className="placeholder-link">{site.projects.ctf.linkLabel} · {copy.ctfLinkPlaceholder}</span>}
      </div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}

function ProjectDialog({ project, onClose }: { project: FeaturedRepo; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const labels = site.projects.caseStudy;

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();
    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const dialog = document.querySelector<HTMLElement>("[role='dialog']");
        const focusable = dialog?.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])");
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", handleKey);
      previous?.focus();
    };
  }, [onClose]);

  const moveVisual = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !visual.current) return;
    const rect = visual.current.getBoundingClientRect();
    visual.current.style.setProperty("--parallax-x", `${((event.clientX - rect.left) / rect.width - .5) * 16}px`);
    visual.current.style.setProperty("--parallax-y", `${((event.clientY - rect.top) / rect.height - .5) * 16}px`);
  };
  const resetVisual = () => {
    visual.current?.style.setProperty("--parallax-x", "0px");
    visual.current?.style.setProperty("--parallax-y", "0px");
  };

  return createPortal(
    <div className="project-dialog-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
        <div className="project-dialog__top"><span className="eyebrow">{project.number} / {labels.notesLabel}</span><button ref={closeButton} type="button" className="dialog-close" onClick={onClose} aria-label={site.copy.close}>×</button></div>
        <p className="project-dialog__repo">{project.fullName}</p>
        <h2 id="project-dialog-title">{project.name.replaceAll("-", " ")}</h2>
        <p className="project-dialog__summary">{project.description || labels.descriptionFallback}</p>
        <div className="project-dialog__visual" data-variant={project.number} ref={visual} onPointerMove={moveVisual} onPointerLeave={resetVisual} aria-hidden="true">
          <div className="dialog-visual__grid" />
          <div className="dialog-visual__orbit dialog-visual__orbit--outer" />
          <div className="dialog-visual__orbit dialog-visual__orbit--inner" />
          <ProjectSchematic project={project} />
          <div className="dialog-visual__label">{project.name.toUpperCase()} <span> / {labels.previewCaption}</span></div>
        </div>
        <div className="case-study-grid">
          <CaseNote title={labels.problemLabel} value={project.problem} />
          <CaseNote title={labels.approachLabel} value={project.approach} />
          <CaseNote title={labels.resultLabel} value={project.result} />
        </div>
        <div className="project-dialog__meta"><span>{labels.roleLabel} · {project.role}</span><span>{labels.stackLabel} · {project.language || labels.languageFallback}</span></div>
        <div className="project-dialog__actions">
          {project.homepage ? <a className="button button-primary" href={project.homepage} target="_blank" rel="noreferrer" data-magnetic>{labels.liveLabel} ↗</a> : <span className="placeholder-link">{labels.liveLabel} · {labels.missingLiveUrl}</span>}
          <a className="button button-quiet" href={project.htmlUrl} target="_blank" rel="noreferrer" data-magnetic>{labels.repoLabel} ↗</a>
        </div>
      </section>
    </div>,
    document.body,
  );
}

function ProjectSchematic({ project }: { project: FeaturedRepo }) {
  const variant = ((Number.parseInt(project.number, 10) || 1) - 1) % 6;
  return (
    <svg className={`project-schematic project-schematic--${variant + 1}`} viewBox="0 0 420 220" fill="none" focusable="false" aria-hidden="true">
      <path className="schematic-frame" d="M42 36h336v148H42z" />
      <path className="schematic-line" d="M42 61h336M68 48h7m10 0h7m10 0h7" />
      {variant === 0 && <g className="schematic-mark"><path d="m210 78 48 19v34c0 34-18 56-48 74-30-18-48-40-48-74V97l48-19Z"/><path d="m190 128 14 14 28-32"/></g>}
      {variant === 1 && <g className="schematic-mark"><path d="m128 124 58-28 57 31 49-33m-106 30 39 35 67-35"/><circle cx="128" cy="124" r="8"/><circle cx="186" cy="96" r="8"/><circle cx="243" cy="127" r="8"/><circle cx="292" cy="94" r="8"/><circle cx="225" cy="162" r="8"/></g>}
      {variant === 2 && <g className="schematic-mark"><path d="m146 99-27 26 27 26m128-52 27 26-27 26"/><path d="M191 160 229 90m-68 91h129m-109-105h90"/><path d="M176 116h27m40 0h38m-99 20h73"/></g>}
      {variant === 3 && <g className="schematic-mark"><path d="M122 162v-43h32v43m18 0V91h32v71m18 0v-57h32v57m18 0v-82h32v82"/><path d="M110 172h220"/></g>}
      {variant === 4 && <g className="schematic-mark"><path d="M183 82h54m-42 0v35l-40 61q-7 11 7 11h96q14 0 7-11l-40-61V82"/><path d="M163 158h114m-93-23h72"/><circle cx="198" cy="147" r="4"/><circle cx="222" cy="130" r="3"/><circle cx="238" cy="153" r="5"/></g>}
      {variant === 5 && <g className="schematic-mark"><rect x="129" y="82" width="72" height="49" rx="2"/><rect x="219" y="82" width="72" height="49" rx="2"/><rect x="129" y="143" width="162" height="24" rx="2"/><path d="M143 99h39m-39 12h25m64-12h39m-39 12h25m-87 42h114"/></g>}
    </svg>
  );
}

function CaseNote({ title, value }: { title: string; value: string }) {
  return <div className="case-note"><span className="eyebrow">{title}</span><p>{value}</p></div>;
}
