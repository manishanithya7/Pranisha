import { site } from "@/data/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <a className="footer-brand" href="#top" aria-label={site.copy.footerBackToTop}><span className="brand-mark__glyph">{site.monogram}</span><span>{site.name}</span></a>
      <p>{site.copy.footerNote}<span aria-hidden="true"> · </span>{new Date().getFullYear()}</p>
      <div className="footer-links">
        <a href={site.github.profileUrl} target="_blank" rel="noreferrer">{site.copy.footerGithub} ↗</a>
        {site.contact.linkedinUrl ? <a href={site.contact.linkedinUrl} target="_blank" rel="noreferrer">{site.copy.footerLinkedin} ↗</a> : <span>{site.contact.linkedinPlaceholder}</span>}
        <a className="back-top" href="#top">{site.copy.footerBackToTop} ↑</a>
      </div>
    </footer>
  );
}
