import { site } from "@/data/site";
import { getFeaturedRepos } from "@/lib/github";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ProjectSection from "@/components/ProjectSection";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import SiteFooter from "@/components/SiteFooter";

export default async function HomePage() {
  const projects = await getFeaturedRepos();
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.seo.personRole,
    description: site.seo.description,
    sameAs: [site.github.profileUrl],
    ...(site.siteUrl ? { url: site.siteUrl } : {}),
    knowsAbout: [...site.seo.knowsAbout],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
      <Navigation />
      <main id="main-content">
        <Hero />
        <AboutSection />
        <ProjectSection projects={projects} />
        <ServicesSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
