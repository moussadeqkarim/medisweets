"use client";

import { usePathname, useRouter } from "next/navigation";
import { languageLabels, languages } from "@/lib/i18n";

export function LanguageSwitcher({ lang }) {
  const pathname = usePathname();
  const router = useRouter();

  function switchLanguage(nextLang) {
    const parts = pathname.split("/").filter(Boolean);
    if (languages.includes(parts[0])) {
      parts[0] = nextLang;
    } else {
      parts.unshift(nextLang);
    }
    localStorage.setItem("medisweetsLanguage", nextLang);
    router.push(`/${parts.join("/")}`);
  }

  return (
    <div className="language-switcher" aria-label="Language selector">
      {languages.map((item) => (
        <button
          className={`language-button${item === lang ? " active" : ""}`}
          key={item}
          type="button"
          onClick={() => switchLanguage(item)}
        >
          {languageLabels[item]}
        </button>
      ))}
    </div>
  );
}
