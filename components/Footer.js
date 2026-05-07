import Link from "next/link";
import { dictionary } from "@/lib/i18n";
import { SocialLinks } from "./SocialLinks";

export function Footer({ lang }) {
  const t = dictionary(lang);

  return (
    <footer className="site-footer">
      <div className="footer-shell">
        <Link className="footer-brand" href={`/${lang}`}>MediSweets</Link>
        <p>{t.footer.tagline}</p>
        <SocialLinks />
        <div className="footer-links">
          <Link href={`/${lang}/privacy`}>{t.footer.privacy}</Link>
          <Link href={`/${lang}/terms`}>{t.footer.terms}</Link>
        </div>
        <small>{t.footer.copy}</small>
      </div>
    </footer>
  );
}
