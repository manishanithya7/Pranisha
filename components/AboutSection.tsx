import { site } from "@/data/site";
import SkillsOrbit from "@/components/SkillsOrbit";

export default function AboutSection() {
  return (
    <section className="section-shell page-gutter about-section" id="about" aria-labelledby="about-title">
      <div className="section-index" aria-hidden="true"><span>01</span><i />{site.copy.sectionLabels.about}</div>
      <div className="about-intro" data-reveal>
        <div>
          <p className="eyebrow">{site.copy.aboutEyebrow}</p>
          <h2 className="section-title" id="about-title">{site.copy.aboutTitle}</h2>
        </div>
        <div className="about-copy">
          {site.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
      </div>

      <div className="credibility-strip" data-reveal aria-label={site.copy.aboutCredibilityLabel}>
        {site.credibility.map((item, index) => (
          <div className="credibility-cell" key={item.label}>
            <span className="mono-label">0{index + 1} / {item.label}</span>
            <p>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="about-lower-grid">
        <div className="about-column" data-reveal>
          <div className="subsection-heading"><span className="eyebrow">{site.copy.learningMapLabel}</span><span className="subsection-mark" aria-hidden="true">↗</span></div>
          <h3 className="subsection-title">{site.skills.title}</h3>
          <p className="subsection-copy">{site.skills.intro}</p>
          <SkillsOrbit />
        </div>
        <div className="about-column timeline-column" data-reveal>
          <div className="subsection-heading"><span className="eyebrow">{site.copy.timelineLabel}</span><span className="subsection-mark" aria-hidden="true">⌁</span></div>
          <div className="timeline-list">
            {site.timeline.map((item, index) => (
              <article className="timeline-item" key={item.title}>
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-meta"><span>{item.kind}</span><span>{item.year}</span></div>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                {index < site.timeline.length - 1 && <span className="timeline-stem" aria-hidden="true" />}
              </article>
            ))}
          </div>
        </div>
      </div>

      <div className="principles-block" data-reveal>
        <div className="principles-heading">
          <p className="eyebrow">{site.copy.principlesLabel}</p>
          <h3>{site.copy.principlesTitle}</h3>
        </div>
        <div className="principles-grid">
          {site.principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="principle-number">{principle.number}</span>
              <h4>{principle.title}</h4>
              <p>{principle.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
