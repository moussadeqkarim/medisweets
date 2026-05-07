import { PageHero } from "@/components/PageHero";
import { dictionary } from "@/lib/i18n";

export default async function PrivacyPage({ params }) {
  const { lang } = await params;
  const t = dictionary(lang);

  return (
    <main>
      <PageHero title={t.legal.privacyTitle} subtitle={t.legal.privacyIntro} />
      <section className="section-pad">
        <div className="section-shell legal-content">
          <h2>{t.legal.privacyTitle}</h2>
          <p>{t.legal.privacyIntro}</p>
          <ul>
            {t.legal.privacyItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
    </main>
  );
}
