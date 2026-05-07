import { PageHero } from "@/components/PageHero";
import { dictionary } from "@/lib/i18n";

export default async function TermsPage({ params }) {
  const { lang } = await params;
  const t = dictionary(lang);

  return (
    <main>
      <PageHero title={t.legal.termsTitle} subtitle={t.legal.termsIntro} />
      <section className="section-pad">
        <div className="section-shell legal-content">
          <h2>{t.legal.termsTitle}</h2>
          <p>{t.legal.termsIntro}</p>
          <ul>
            {t.legal.termsItems.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>
    </main>
  );
}
