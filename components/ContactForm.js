"use client";

import { WhatsAppIcon } from "./icons";
import { whatsappUrl } from "@/lib/whatsapp";

const contactHelpLabels = {
  en: "Have a question? Message us on WhatsApp",
  fr: "Une question ? Écrivez-nous sur WhatsApp",
  ar: "هل لديك سؤال؟ راسلنا على واتساب",
};

const contactHelpMessages = {
  en: "Hello MediSweets! I have a question and would like some help.",
  fr: "Bonjour MediSweets ! J'ai une question et j'aimerais avoir de l'aide.",
  ar: "مرحبا MediSweets! لدي سؤال وأود الحصول على المساعدة.",
};

export function ContactForm({ lang }) {
  const label = contactHelpLabels[lang] ?? contactHelpLabels.en;
  const message = contactHelpMessages[lang] ?? contactHelpMessages.en;

  return (
    <div className="contact-whatsapp-card">
      <a className="button button-whatsapp contact-whatsapp-button" href={whatsappUrl(message)} target="_blank" rel="noopener">
        <WhatsAppIcon />
        {label}
      </a>
    </div>
  );
}
