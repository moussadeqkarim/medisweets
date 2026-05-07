import { notFound } from "next/navigation";
import { DocumentSettings } from "@/components/DocumentSettings";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { isLanguage, languages } from "@/lib/i18n";

export function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return {
    title: "MediSweets | Moroccan Handmade Sweets & Savoury Dishes",
    description: "Handmade Moroccan sweets and savoury dishes in Ajax, Ontario. Check availability and order through WhatsApp.",
    alternates: {
      languages: {
        en: "/en",
        fr: "/fr",
        ar: "/ar",
      },
    },
  };
}

export default async function LangLayout({ children, params }) {
  const { lang } = await params;
  if (!isLanguage(lang)) notFound();

  return (
    <>
      <DocumentSettings lang={lang} />
      <Header lang={lang} />
      {children}
      <Footer lang={lang} />
    </>
  );
}
