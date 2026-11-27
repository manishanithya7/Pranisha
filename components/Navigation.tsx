"use client";

import { useState } from "react";
import { site } from "@/data/site";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <nav className="nav-shell" aria-label={site.copy.navLabel}>
        <a className="brand-mark" href="#top" onClick={close} aria-label={`${site.name}, home`}>
          <span>{site.monogram}</span><i aria-hidden="true" />
        </a>
        <div className={`nav-links ${open ? "is-open" : ""}`} id="mobile-navigation">
          {site.copy.navItems.map((link, index) => (
            <a href={link.href} key={link.href} onClick={close}>
              <span className="nav-index">0{index + 1}</span>{link.label}
            </a>
          ))}
          <a className="nav-contact" href="#contact" onClick={close}>{site.copy.letsTalk}<span aria-hidden="true">↗</span></a>
        </div>
        <button
          className="nav-menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? site.copy.menuClose : site.copy.menuOpen}
          onClick={() => setOpen((value) => !value)}
        >
          <span /><span />
        </button>
      </nav>
    </header>
  );
}
