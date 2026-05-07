import { AboutSection } from "../page";
import { PageHero } from "@/components/PageHero";
import { dictionary } from "@/lib/i18n";

export default async function AboutPage({ params }) {
  const { lang } = await params;
  const t = dictionary(lang);

  return (
    <main>
      <PageHero title={t.about.title} subtitle={t.about.bodyOne} />
      <AboutSection lang={lang} />
    </main>
  );
}
