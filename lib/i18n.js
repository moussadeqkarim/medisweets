export const languages = ["en", "fr", "ar"];

export const languageLabels = {
  en: "EN",
  fr: "FR",
  ar: "عربي",
};

export function isLanguage(value) {
  return languages.includes(value);
}

export function dictionary(lang) {
  return translations[isLanguage(lang) ? lang : "en"];
}

export const translations = {
  en: {
    brand: {
      tagline: "Handmade Sweet & Savoury Dishes — Small Orders • Large Events • Catering",
    },
    nav: { home: "Home", about: "About", menu: "Menu", contact: "Contact" },
    hero: {
      title: "The Authentic Taste of Morocco — Handmade with Love in Ajax",
      subtitle: "From delicate Kaab Ghazal to savoury Bastilla, every bite tells a story of tradition.",
      menuCta: "Explore Our Menu",
      whatsappCta: "Check Availability on WhatsApp",
    },
    intro: {
      small: "Freshly prepared",
      fresh: "Made to order in Ajax",
      orders: "For every occasion",
      events: "Small orders, large events, catering",
      payments: "Easy payment",
      paymentMethods: "Cash on delivery or e-transfer",
    },
    about: {
      label: "Our Story",
      title: "Our Story — Where Passion Meets Tradition",
      bodyOne:
        "MediSweets is a home-based Moroccan kitchen in Ajax, where every sweet and savoury dish is prepared from scratch by hand. The recipes come from family traditions passed down through generations, shaped by patience, care, and the warm hospitality Morocco is known for.",
      bodyTwo:
        "We use pure ingredients with no preservatives and no shortcuts: fine almonds, orange blossom water, pure honey, fragrant spices, and fresh dough prepared for each order. Whether you are ordering a small tray or planning a larger gathering, everything is made fresh with attention to detail.",
      valueHomemade: "100% Homemade",
      valuePure: "Pure Ingredients",
      valueLove: "Made with Love",
    },
    menu: {
      label: "Our Menu",
      title: "Handmade Sweets & Savoury Favourites",
      subtitle:
        "Choose your quantities, add items to your availability cart, then send one WhatsApp message with everything you want. MediSweets will confirm what is available and the final total.",
      sweets: "Sweets",
      salty: "Salty",
      add: "Add to Availability Cart",
      quick: "Check Availability on WhatsApp",
    },
    contact: {
      label: "Contact & Delivery",
      title: "Ready for a sweet table or savoury tray?",
      subtitle: "Send a message with your preferred items, date, and quantity. We will confirm availability and pickup or delivery details.",
      phoneLabel: "Phone",
      locationLabel: "Location",
      location: "Ajax, Ontario",
      paymentLabel: "Payment",
      payment: "Cash on Delivery • Interac e-Transfer",
      delivery:
        "Delivery can be arranged for an extra fee. We serve Ajax and surrounding areas. Please contact us for a quote.",
    },
    form: {
      name: "Name",
      email: "Email",
      message: "Message",
      submit: "Send Message",
      success: "Message sent! We will get back to you soon.",
    },
    cart: {
      title: "Availability Cart",
      empty: "Your cart is empty. Add the items you want to check from the menu.",
      totalItems: "Total items",
      continue: "Send Availability Request",
      remove: "Remove",
    },
    footer: {
      tagline: "Handmade with love in Ajax, Ontario",
      copy: "© 2026 MediSweets. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms & Legal",
    },
    whatsapp: {
      empty:
        "Hello MediSweets! I would like to check what is available today. Could you please help me place an order?",
      single:
        "Hello MediSweets! Is this item available? I am interested in {qty}x {name} ({price}). Please confirm availability and the final total. I can pay by cash on delivery or e-transfer.",
      start: "Hello MediSweets! Are these items available? I am interested in:",
      total:
        "Total items: {total}. Please confirm what is available and the final total. I can pay by cash on delivery or e-transfer.",
    },
    products: {
      assortedTray: "Assorted Sweets Tray",
      kaabGhazal: "Kaab Ghazal",
      mhansha: "Mhansha",
      fakkas: "Fakkas",
      ghriba: "Ghriba (Almond or Walnut)",
      ghribaBahla: "Ghriba Bahla",
      almondBriwates: "Almond Briwates/Cigar",
      salou: "Salou",
      klii: "Klii (box ~1 lb)",
      mlawi: "Mlawi",
      mlawiStuffed: "Mlawi Stuffed",
      bastillaChicken: "Bastilla (Chicken)",
      bastillaSeafood: "Bastilla (Seafood)",
      nems: "Nems (Seafood, ground beef or chicken)",
    },
    legal: {
      privacyTitle: "Privacy Policy",
      privacyIntro:
        "MediSweets only collects the information needed to respond to your questions and prepare your order.",
      privacyItems: [
        "Contact details you send through the contact form or WhatsApp may be used to reply to you about your request.",
        "Order details sent through WhatsApp are used to confirm availability, pickup, delivery, and payment method.",
        "We do not sell customer information.",
      ],
      termsTitle: "Terms & Legal",
      termsIntro:
        "MediSweets is currently accepting availability requests through WhatsApp. Orders are confirmed only after MediSweets replies and agrees on details with the customer.",
      termsItems: [
        "Prices are listed in Canadian dollars and may be confirmed before each order is accepted.",
        "Payment is currently cash on delivery or Interac e-Transfer.",
        "Delivery may be available for an extra fee in Ajax and surrounding areas.",
      ],
    },
  },
  fr: {
    brand: {
      tagline: "Plats sucrés et salés faits maison — Petites commandes • Grands événements • Traiteur",
    },
    nav: { home: "Accueil", about: "À propos", menu: "Menu", contact: "Contact" },
    hero: {
      title: "Le goût authentique du Maroc — fait avec amour à Ajax",
      subtitle: "Du délicat Kaab Ghazal à la savoureuse Bastilla, chaque bouchée raconte une histoire de tradition.",
      menuCta: "Découvrir Notre Menu",
      whatsappCta: "Vérifier la disponibilité sur WhatsApp",
    },
    intro: {
      small: "Préparé frais",
      fresh: "Fait sur commande à Ajax",
      orders: "Pour chaque occasion",
      events: "Petites commandes, grands événements, traiteur",
      payments: "Paiement facile",
      paymentMethods: "Paiement à la livraison ou virement Interac",
    },
    about: {
      label: "Notre histoire",
      title: "Notre histoire — Quand la passion rencontre la tradition",
      bodyOne:
        "MediSweets est une cuisine marocaine familiale à Ajax, où chaque douceur et chaque plat salé est préparé à la main, à partir de zéro. Les recettes viennent de traditions familiales transmises de génération en génération, avec patience, soin et l'hospitalité chaleureuse du Maroc.",
      bodyTwo:
        "Nous utilisons des ingrédients purs, sans conservateurs et sans raccourcis : amandes de qualité, eau de fleur d'oranger, miel pur, épices parfumées et pâte fraîche préparée pour chaque commande. Que ce soit pour un petit plateau ou une grande réception, tout est préparé frais avec attention.",
      valueHomemade: "100 % fait maison",
      valuePure: "Ingrédients purs",
      valueLove: "Fait avec amour",
    },
    menu: {
      label: "Notre menu",
      title: "Douceurs artisanales et spécialités salées",
      subtitle:
        "Choisissez vos quantités, ajoutez les articles au panier de disponibilité, puis envoyez un seul message WhatsApp. MediSweets confirmera ce qui est disponible et le total final.",
      sweets: "Sucrés",
      salty: "Salés",
      add: "Ajouter au panier",
      quick: "Vérifier cet article",
    },
    contact: {
      label: "Contact et livraison",
      title: "Prêt pour une table sucrée ou un plateau salé ?",
      subtitle: "Envoyez-nous vos choix, la date souhaitée et les quantités. Nous confirmerons la disponibilité ainsi que les détails de ramassage ou de livraison.",
      phoneLabel: "Téléphone",
      locationLabel: "Emplacement",
      location: "Ajax, Ontario",
      paymentLabel: "Paiement",
      payment: "Paiement à la livraison • Virement Interac",
      delivery:
        "La livraison peut être organisée moyennant des frais supplémentaires. Nous desservons Ajax et les environs. Contactez-nous pour obtenir une estimation.",
    },
    form: {
      name: "Nom",
      email: "Courriel",
      message: "Message",
      submit: "Envoyer le message",
      success: "Message envoyé ! Nous vous répondrons bientôt.",
    },
    cart: {
      title: "Panier de disponibilité",
      empty: "Votre panier est vide. Ajoutez les articles à vérifier depuis le menu.",
      totalItems: "Articles au total",
      continue: "Envoyer la demande",
      remove: "Retirer",
    },
    footer: {
      tagline: "Fait avec amour à Ajax, Ontario",
      copy: "© 2026 MediSweets. Tous droits réservés.",
      privacy: "Confidentialité",
      terms: "Conditions et mentions légales",
    },
    whatsapp: {
      empty:
        "Bonjour MediSweets ! J'aimerais vérifier ce qui est disponible aujourd'hui. Pouvez-vous m'aider à passer une commande ?",
      single:
        "Bonjour MediSweets ! Cet article est-il disponible ? Je suis intéressé(e) par {qty}x {name} ({price}). Merci de confirmer la disponibilité et le total final. Je peux payer à la livraison ou par virement Interac.",
      start: "Bonjour MediSweets ! Ces articles sont-ils disponibles ? Je suis intéressé(e) par :",
      total:
        "Articles au total : {total}. Merci de confirmer ce qui est disponible et le total final. Je peux payer à la livraison ou par virement Interac.",
    },
    products: {
      assortedTray: "Plateau de douceurs assorties",
      kaabGhazal: "Kaab Ghazal",
      mhansha: "Mhansha",
      fakkas: "Fakkas",
      ghriba: "Ghriba (amande ou noix)",
      ghribaBahla: "Ghriba Bahla",
      almondBriwates: "Briwates/Cigares aux amandes",
      salou: "Salou",
      klii: "Klii (boîte ~1 lb)",
      mlawi: "Mlawi",
      mlawiStuffed: "Mlawi farci",
      bastillaChicken: "Bastilla (poulet)",
      bastillaSeafood: "Bastilla (fruits de mer)",
      nems: "Nems (fruits de mer, boeuf haché ou poulet)",
    },
    legal: {
      privacyTitle: "Politique de confidentialité",
      privacyIntro:
        "MediSweets recueille uniquement les informations nécessaires pour répondre à vos questions et préparer votre commande.",
      privacyItems: [
        "Les coordonnées envoyées par formulaire ou WhatsApp peuvent être utilisées pour répondre à votre demande.",
        "Les détails de commande envoyés par WhatsApp servent à confirmer la disponibilité, le ramassage, la livraison et le paiement.",
        "Nous ne vendons pas les informations des clients.",
      ],
      termsTitle: "Conditions et mentions légales",
      termsIntro:
        "MediSweets accepte actuellement les demandes de disponibilité par WhatsApp. Les commandes sont confirmées seulement après réponse et accord sur les détails.",
      termsItems: [
        "Les prix sont indiqués en dollars canadiens et peuvent être confirmés avant chaque commande.",
        "Le paiement se fait actuellement à la livraison ou par virement Interac.",
        "La livraison peut être offerte avec frais supplémentaires à Ajax et dans les environs.",
      ],
    },
  },
  ar: {
    brand: {
      tagline: "حلويات وأطباق مالحة منزلية — طلبات صغيرة • مناسبات كبيرة • تموين",
    },
    nav: { home: "الرئيسية", about: "من نحن", menu: "القائمة", contact: "اتصل بنا" },
    hero: {
      title: "المذاق المغربي الأصيل — مصنوع بحب في أجاكس",
      subtitle: "من كعب الغزال الرقيق إلى البسطيلة الشهية، كل لقمة تحكي قصة من التراث.",
      menuCta: "استكشف القائمة",
      whatsappCta: "تحقق من التوفر عبر واتساب",
    },
    intro: {
      small: "تحضير طازج",
      fresh: "يصنع حسب الطلب في أجاكس",
      orders: "لكل مناسبة",
      events: "طلبات صغيرة، مناسبات كبيرة، وتموين",
      payments: "دفع سهل",
      paymentMethods: "الدفع عند التسليم أو تحويل إلكتروني",
    },
    about: {
      label: "قصتنا",
      title: "قصتنا — حيث يلتقي الشغف بالتقاليد",
      bodyOne:
        "MediSweets مطبخ مغربي منزلي في أجاكس، حيث تحضر كل الحلوى والأطباق المالحة يدويا ومن الصفر. وصفاتنا مستوحاة من تقاليد عائلية توارثناها عبر الأجيال، بروح الصبر والعناية وكرم الضيافة المغربي.",
      bodyTwo:
        "نستخدم مكونات نقية من دون مواد حافظة ومن دون اختصارات: أجود أنواع اللوز، ماء الزهر، عسل نقي، توابل عطرة، وعجين طازج يحضر لكل طلب. سواء كان طلبك صينية صغيرة أو مناسبة كبيرة، نحضره طازجا وبكل اهتمام.",
      valueHomemade: "منزلي 100%",
      valuePure: "مكونات نقية",
      valueLove: "مصنوع بحب",
    },
    menu: {
      label: "قائمتنا",
      title: "حلويات يدوية ومأكولات مالحة مفضلة",
      subtitle:
        "اختر الكميات، أضف الأصناف إلى سلة التوفر، ثم أرسل رسالة واتساب واحدة بكل ما تريده. سيؤكد MediSweets الأصناف المتوفرة والسعر النهائي.",
      sweets: "حلويات",
      salty: "مالح",
      add: "أضف إلى السلة",
      quick: "تحقق من هذا الصنف",
    },
    contact: {
      label: "التواصل والتوصيل",
      title: "هل ترغب في صينية حلويات أو طبق مالح؟",
      subtitle: "أرسل لنا الأصناف المطلوبة والتاريخ والكمية. سنؤكد لك التوفر وتفاصيل الاستلام أو التوصيل.",
      phoneLabel: "الهاتف",
      locationLabel: "الموقع",
      location: "أجاكس، أونتاريو",
      paymentLabel: "الدفع",
      payment: "الدفع عند التسليم • تحويل Interac الإلكتروني",
      delivery:
        "يمكن ترتيب التوصيل مقابل رسوم إضافية. نخدم أجاكس والمناطق المحيطة. يرجى التواصل معنا للحصول على السعر.",
    },
    form: {
      name: "الاسم",
      email: "البريد الإلكتروني",
      message: "الرسالة",
      submit: "إرسال الرسالة",
      success: "تم إرسال الرسالة! سنتواصل معك قريبا.",
    },
    cart: {
      title: "سلة التوفر",
      empty: "السلة فارغة. أضف الأصناف التي تريد التحقق منها من القائمة.",
      totalItems: "إجمالي الأصناف",
      continue: "إرسال طلب التوفر",
      remove: "حذف",
    },
    footer: {
      tagline: "مصنوع بحب في أجاكس، أونتاريو",
      copy: "© 2026 MediSweets. جميع الحقوق محفوظة.",
      privacy: "سياسة الخصوصية",
      terms: "الشروط والمعلومات القانونية",
    },
    whatsapp: {
      empty:
        "مرحبا MediSweets! أود معرفة ما هو متوفر اليوم. هل يمكنكم مساعدتي في تقديم طلب؟",
      single:
        "مرحبا MediSweets! هل هذا الصنف متوفر؟ أنا مهتم بطلب {qty}x {name} ({price}). من فضلكم أكدوا التوفر والسعر النهائي. يمكنني الدفع عند التسليم أو عبر التحويل الإلكتروني.",
      start: "مرحبا MediSweets! هل هذه الأصناف متوفرة؟ أنا مهتم بطلب:",
      total:
        "إجمالي الأصناف: {total}. من فضلكم أكدوا ما هو متوفر والسعر النهائي. يمكنني الدفع عند التسليم أو عبر التحويل الإلكتروني.",
    },
    products: {
      assortedTray: "صينية حلويات مشكلة",
      kaabGhazal: "كعب الغزال",
      mhansha: "محنشة",
      fakkas: "فقاص",
      ghriba: "غريبة (لوز أو جوز)",
      ghribaBahla: "غريبة بهلة",
      almondBriwates: "بريوات/سيجار باللوز",
      salou: "سلو",
      klii: "خليع",
      mlawi: "ملاوي",
      mlawiStuffed: "ملاوي معمر",
      bastillaChicken: "بسطيلة (دجاج)",
      bastillaSeafood: "بسطيلة (فواكه البحر)",
      nems: "نيمز (فواكه البحر، لحم مفروم أو دجاج)",
    },
    legal: {
      privacyTitle: "سياسة الخصوصية",
      privacyIntro:
        "يجمع MediSweets فقط المعلومات اللازمة للرد على أسئلتك وتحضير طلبك.",
      privacyItems: [
        "قد نستخدم بيانات التواصل التي ترسلها عبر النموذج أو واتساب للرد على طلبك.",
        "تستخدم تفاصيل الطلب المرسلة عبر واتساب لتأكيد التوفر والاستلام والتوصيل وطريقة الدفع.",
        "لا نقوم ببيع معلومات العملاء.",
      ],
      termsTitle: "الشروط والمعلومات القانونية",
      termsIntro:
        "يقبل MediSweets حاليا طلبات التحقق من التوفر عبر واتساب. يتم تأكيد الطلب فقط بعد رد MediSweets والاتفاق مع الزبون على التفاصيل.",
      termsItems: [
        "الأسعار بالدولار الكندي ويمكن تأكيدها قبل قبول كل طلب.",
        "الدفع حاليا عند التسليم أو عبر تحويل Interac الإلكتروني.",
        "قد يكون التوصيل متاحا مقابل رسوم إضافية في أجاكس والمناطق المحيطة.",
      ],
    },
  },
};
