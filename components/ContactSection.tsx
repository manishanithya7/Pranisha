import { site } from "@/data/site";
import ContactForm from "@/components/ContactForm";
import CopyEmailButton from "@/components/CopyEmailButton";

export default function ContactSection() {
  const emailReady = Boolean(site.contact.email.trim());
  const linkedinReady = Boolean(site.contact.linkedinUrl.trim());
  const calendarReady = Boolean(site.contact.calendarUrl.trim());
  const resumeReady = Boolean(site.contact.resumeUrl.trim());

  return (
    <section className="section-shell page-gutter contact-section" id="contact" aria-labelledby="contact-title">
      <div className="section-index" aria-hidden="true"><span>04</span><i />{site.copy.sectionLabels.contact}</div>
      <div className="contact-heading" data-reveal>
        <p className="eyebrow">{site.copy.contactEyebrow}</p>
        <h2 className="section-title" id="contact-title">{site.copy.contactTitle}</h2>
        <p className="section-lede">{site.contact.intro}</p>
      </div>
      <div className="contact-grid">
        <aside className="contact-aside" data-reveal aria-label={site.copy.contactLinksLabel}>
          <div className="contact-method">
            <span className="eyebrow">{site.copy.emailLabel}</span>
            <p>{emailReady ? site.contact.email : site.contact.emailPlaceholder}</p>
            <div className="contact-actions-row">
              {emailReady ? <a href={`mailto:${site.contact.email}?subject=${encodeURIComponent(site.contact.mailSubject)}`}>{site.copy.writeEmail} ↗</a> : <span className="placeholder-link">{site.copy.emailSetupHint}</span>}
              <CopyEmailButton email={site.contact.email} />
            </div>
          </div>
          <div className="contact-method">
            <span className="eyebrow">{site.copy.elsewhereLabel}</span>
            <div className="social-links">
              <a href={site.github.profileUrl} target="_blank" rel="noreferrer">{site.copy.footerGithub} <span aria-hidden="true">↗</span></a>
              {linkedinReady ? <a href={site.contact.linkedinUrl} target="_blank" rel="noreferrer">{site.copy.footerLinkedin} <span aria-hidden="true">↗</span></a> : <span className="placeholder-link">{site.contact.linkedinPlaceholder}</span>}
            </div>
          </div>
          <div className="contact-optional-links">
            {calendarReady ? <a className="text-link" href={site.contact.calendarUrl} target="_blank" rel="noreferrer">{site.copy.bookCall} ↗</a> : <button className="text-link optional-link-disabled" type="button" disabled aria-describedby="calendar-placeholder">{site.copy.bookCall} ↗</button>}
            {!calendarReady && <span id="calendar-placeholder" className="placeholder-link">{site.contact.calendarPlaceholder}</span>}
            {resumeReady ? <a className="text-link" href={site.contact.resumeUrl} download>{site.copy.downloadResume} ↓</a> : <button className="text-link optional-link-disabled" type="button" disabled aria-describedby="resume-placeholder">{site.copy.downloadResume} ↓</button>}
            {!resumeReady && <span id="resume-placeholder" className="placeholder-link">{site.contact.resumePlaceholder}</span>}
          </div>
          <p className="response-promise"><span className="status-dot" />{site.contact.responsePromise}</p>
        </aside>
        <ContactForm />
      </div>
    </section>
  );
}
