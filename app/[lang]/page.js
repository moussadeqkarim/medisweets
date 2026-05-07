import Link from "next/link";
import { MenuClient } from "@/components/MenuClient";
import { SocialLinks } from "@/components/SocialLinks";
import { ContactForm } from "@/components/ContactForm";
import { dictionary } from "@/lib/i18n";

export default async function HomePage({ params }) {
  const { lang } = await params;
  const t = dictionary(lang);

  return (
    <main>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-content">
          <h1 id="hero-title">{t.hero.title}</h1>
          <p>{t.hero.subtitle}</p>
          <div className="hero-buttons">
            <Link className="button button-primary" href={`/${lang}/menu`}>{t.hero.menuCta}</Link>
          </div>
        </div>
      </section>

      <section className="intro-band" aria-label="MediSweets highlights">
        <div className="intro-grid">
          <div>
            <span>{t.intro.small}</span>
            <strong>{t.intro.fresh}</strong>
          </div>
          <div>
            <span>{t.intro.orders}</span>
            <strong>{t.intro.events}</strong>
          </div>
          <div>
            <span>{t.intro.payments}</span>
            <strong>{t.intro.paymentMethods}</strong>
          </div>
        </div>
      </section>

      <AboutSection lang={lang} />
      <MenuSection lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}

export function AboutSection({ lang }) {
  const t = dictionary(lang);

  return (
    <section className="about section-pad" id="about" aria-labelledby="about-title">
      <div className="section-shell about-grid">
        <div className="image-frame">
          <img src="/images/about.jpg" alt="Moroccan bastilla served on a patterned table" />
        </div>
        <div className="section-copy">
          <p className="section-label">{t.about.label}</p>
          <h2 id="about-title">{t.about.title}</h2>
          <p>{t.about.bodyOne}</p>
          <p>{t.about.bodyTwo}</p>
          <div className="values-row" aria-label="MediSweets values">
            <div className="value-card"><span aria-hidden="true">⌂</span><strong>{t.about.valueHomemade}</strong></div>
            <div className="value-card"><span aria-hidden="true">✦</span><strong>{t.about.valuePure}</strong></div>
            <div className="value-card"><span aria-hidden="true">♡</span><strong>{t.about.valueLove}</strong></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function MenuSection({ lang }) {
  const t = dictionary(lang);

  return (
    <section className="menu section-pad" id="menu" aria-labelledby="menu-title">
      <div className="section-shell">
        <div className="section-heading">
          <p className="section-label">{t.menu.label}</p>
          <h2 id="menu-title">{t.menu.title}</h2>
          <p>{t.menu.subtitle}</p>
        </div>
        <MenuClient lang={lang} />
      </div>
    </section>
  );
}

export function ContactSection({ lang, showHeading = true }) {
  const t = dictionary(lang);

  return (
    <section className="contact section-pad" id="contact" aria-labelledby="contact-title">
      <div className="section-shell contact-grid">
        <div className="section-copy">
          {showHeading ? (
            <>
              <p className="section-label">{t.contact.label}</p>
              <h2 id="contact-title">{t.contact.title}</h2>
              <p>{t.contact.subtitle}</p>
            </>
          ) : (
            <p className="section-label">{t.contact.label}</p>
          )}

          <div className="contact-list">
            <a href="tel:+14167029208">
              <span aria-hidden="true">☎</span>
              <strong>{t.contact.phoneLabel}</strong>
              <span>+1 (416) 702-9208</span>
            </a>
            <div>
              <span aria-hidden="true">⌖</span>
              <strong>{t.contact.locationLabel}</strong>
              <span>{t.contact.location}</span>
            </div>
            <div>
              <span aria-hidden="true">$</span>
              <strong>{t.contact.paymentLabel}</strong>
              <span>{t.contact.payment}</span>
            </div>
          </div>

          <p className="delivery-note">{t.contact.delivery}</p>
          <SocialLinks />
        </div>

        <ContactForm lang={lang} />
      </div>
    </section>
  );
}
