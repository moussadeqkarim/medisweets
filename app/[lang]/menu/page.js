import { MenuSection } from "../page";
import { PageHero } from "@/components/PageHero";
import { dictionary } from "@/lib/i18n";

export default async function MenuPage({ params }) {
  const { lang } = await params;
  const t = dictionary(lang);

  return (
    <main>
      <PageHero title={t.menu.title} subtitle={t.menu.subtitle} />
      <MenuSection lang={lang} />
    </main>
  );
}
