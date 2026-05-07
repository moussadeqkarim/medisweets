"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { dictionary } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = [
  ["home", ""],
  ["about", "about"],
  ["menu", "menu"],
  ["contact", "contact"],
];

export function Header({ lang }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = dictionary(lang);

  function href(slug) {
    return slug ? `/${lang}/${slug}` : `/${lang}`;
  }

  function isActive(slug) {
    return pathname === href(slug);
  }

  return (
    <header className="site-header">
      <div className="header-shell">
        <Link className="brand" href={`/${lang}`} onClick={() => setOpen(false)}>
          <span className="brand-name">MediSweets</span>
          <span className="brand-tagline">{t.brand.tagline}</span>
        </Link>

        <button
          className="mobile-toggle"
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className="header-actions" style={{ transform: open ? "translateY(0)" : undefined }}>
          <nav className="primary-nav" aria-label="Primary navigation">
            {navItems.map(([key, slug]) => (
              <Link className={isActive(slug) ? "active" : ""} href={href(slug)} key={key} onClick={() => setOpen(false)}>
                {t.nav[key]}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher lang={lang} />
        </div>
      </div>
    </header>
  );
}
