import { ContactSection } from "../page";
import { PageHero } from "@/components/PageHero";
import { dictionary } from "@/lib/i18n";

export default async function ContactPage({ params }) {
  const { lang } = await params;
  const t = dictionary(lang);

  return (
    <main>
      <PageHero title={t.contact.title} subtitle={t.contact.subtitle} />
      <ContactSection lang={lang} showHeading={false} />
    </main>
  );
}
