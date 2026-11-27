import { site } from "@/data/site";

export default function ServicesSection() {
  return (
    <section className="section-shell page-gutter services-section" id="services" aria-labelledby="services-title">
      <div className="section-index" aria-hidden="true"><span>03</span><i />{site.copy.sectionLabels.services}</div>
      <div className="services-heading" data-reveal>
        <div><p className="eyebrow">{site.copy.servicesEyebrow}</p><h2 className="section-title" id="services-title">{site.copy.servicesTitle}</h2></div>
        <p className="section-lede">{site.copy.servicesIntro}</p>
      </div>
      <div className="services-list">
        {site.services.map((service) => (
          <article className="service-row" key={service.number} data-reveal>
            <span className="service-number">{service.number}</span>
            <div className="service-main"><h3>{service.title}</h3><p>{service.detail}</p></div>
            <div className="service-deliverable"><span className="eyebrow">{site.copy.deliverablesLabel}</span><p>{service.deliverable}</p></div>
            <a className="service-arrow" href="#contact" aria-label={`${site.copy.discussServiceLabel}: ${service.title}`}><span aria-hidden="true">↗</span></a>
          </article>
        ))}
      </div>
      <p className="scope-note"><span className="scope-note__mark" aria-hidden="true">!</span>{site.copy.scopeNote}</p>
    </section>
  );
}
