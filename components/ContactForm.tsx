"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

export default function ContactForm() {
  const [projectType, setProjectType] = useState<string>(site.contact.projectTypes[0]);
  const [status, setStatus] = useState<"idle" | "draft" | "missing" | "error">("idle");
  const copy = site.copy.form;

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("idle");
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("website") || "").trim()) return;
    if (!form.reportValidity()) {
      setStatus("error");
      return;
    }
    if (!site.contact.email.trim()) {
      setStatus("missing");
      return;
    }

    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const body = `Project type: ${projectType}\nFrom: ${name} (${email})\n\n${message}`;
    window.location.href = `mailto:${site.contact.email}?subject=${encodeURIComponent(site.contact.mailSubject)}&body=${encodeURIComponent(body)}`;
    setStatus("draft");
  };

  return (
    <form className="contact-form" onSubmit={submit} noValidate data-reveal>
      <div className="form-topline"><span className="eyebrow">{copy.shortNote}</span><span className="form-counter">{copy.fieldCount}</span></div>
      <div className="form-row">
        <label htmlFor="contact-name">{copy.nameLabel} <span aria-hidden="true">*</span></label>
        <input id="contact-name" name="name" type="text" autoComplete="name" placeholder={copy.namePlaceholder} required minLength={2} maxLength={80} />
      </div>
      <div className="form-row">
        <label htmlFor="contact-email">{copy.emailLabel} <span aria-hidden="true">*</span></label>
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder={copy.emailPlaceholder} required maxLength={160} />
      </div>
      <div className="form-row">
        <label htmlFor="contact-message">{copy.messageLabel} <span aria-hidden="true">*</span></label>
        <textarea id="contact-message" name="message" rows={4} placeholder={copy.messagePlaceholder} required minLength={10} maxLength={3000} />
      </div>
      <fieldset className="project-type-fieldset">
        <legend>{copy.projectTypeLegend}</legend>
        <div className="project-type-chips">
          {site.contact.projectTypes.map((type) => (
            <button type="button" className={projectType === type ? "type-chip is-selected" : "type-chip"} aria-pressed={projectType === type} key={type} onClick={() => setProjectType(type)}>{type}</button>
          ))}
        </div>
      </fieldset>
      <label className="honeypot" aria-hidden="true" tabIndex={-1}>
        {copy.honeypotLabel}
        <input type="text" name="website" autoComplete="off" tabIndex={-1} />
      </label>
      <div className="form-submit-row">
        <button type="submit" className="button button-primary" data-magnetic>{copy.submit} <span aria-hidden="true">↗</span></button>
        <span className="form-privacy">{copy.privacy}</span>
      </div>
      <p className={`form-feedback ${status !== "idle" ? "is-visible" : ""}`} role="status" aria-live="polite">
        {status === "draft" && site.contact.formSuccess}
        {status === "missing" && site.contact.formMissingEmail}
        {status === "error" && site.contact.formError}
      </p>
    </form>
  );
}
