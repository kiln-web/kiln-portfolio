// =========================================================
// Kiln: language switch and WhatsApp links
// =========================================================

const WHATSAPP_NUMBER = "96171626646"; // international format, no + or spaces

const translations = {
  en: {
    "brand.plain": "Kiln, web design by Joseph Yammine",
    "nav.services": "Services",
    "nav.work": "Work",
    "nav.process": "Process",
    "nav.about": "About",
    "nav.contact": "Contact",
    "cta.short": "WhatsApp me",
    "cta.chat": "Chat on WhatsApp",
    "cta.services": "See my work",
    "cta.email": "Send an email",
    "hero.eyebrow": "Web design for small businesses in Lebanon",
    "hero.title": "Social media makes you seen. <span class=\"hl\">A website makes you remembered.</span>",
    "hero.lead": "I build fast, mobile-friendly websites for restaurants, cafés, gyms, salons and shops, in English and Arabic, so people find you on Google and reach you in one tap.",
    "badge.secure": "Secure by default",
    "badge.mobile": "Mobile-first",
    "badge.lang": "English &amp; Arabic",
    "badge.wa": "WhatsApp built in",
    "badge.google": "Found on Google",
    "why.title": "Already on Instagram? A website still matters.",
    "why.1.t": "Show up on Google",
    "why.1.d": "When someone searches \"best café near me\", Google shows websites and map listings, not Instagram posts.",
    "why.2.t": "Answer questions instantly",
    "why.2.d": "Your menu, prices, hours and location in one place, instead of buried in old posts and DMs.",
    "why.3.t": "Own your online presence",
    "why.3.d": "Accounts can be hacked or algorithms can change. Your website stays yours and keeps working.",
    "services.eyebrow": "Services",
    "services.title": "Everything your business needs online",
    "s1.t": "Business website",
    "s1.d": "A clean, fast site with your services, menu or products, photos, hours and location.",
    "s2.t": "English &amp; Arabic",
    "s2.d": "Bilingual sites with a proper right-to-left Arabic layout, not just translated text.",
    "s3.t": "WhatsApp &amp; booking",
    "s3.d": "One-tap WhatsApp chat, click-to-call, and simple booking or order requests.",
    "s4.t": "Google Business Profile",
    "s4.d": "I set up or fix your Google Maps listing so nearby customers can find you.",
    "s5.t": "Search basics (SEO)",
    "s5.d": "Page titles, descriptions and local keywords so you appear in searches like \"gym in Jounieh\".",
    "s6.t": "Monthly care plan",
    "s6.d": "Updates to your prices and hours, backups, security checks and monitoring, so your site never goes down unnoticed.",
    "work.eyebrow": "Work",
    "work.title": "Sample sites",
    "work.lead": "Demo websites for four kinds of local business, to show what yours could look like.",
    "w1.t": "Restaurant &amp; café",
    "w1.d": "Menu, photos, opening hours, location and WhatsApp orders.",
    "w2.t": "Gym &amp; fitness",
    "w2.d": "Classes, membership plans, trainers and a free-trial request.",
    "w3.t": "Shop &amp; retail",
    "w3.d": "Product catalog, prices, store location and WhatsApp ordering.",
    "w4.t": "Salon &amp; beauty",
    "w4.d": "Services and prices, gallery, team and appointment requests.",
    "tag.soon": "Demo coming soon",
    "process.eyebrow": "Process",
    "process.title": "Simple from start to launch",
    "p1.t": "Free chat",
    "p1.d": "Tell me about your business and what you need. No commitment.",
    "p2.t": "Design preview",
    "p2.d": "You see a preview of your homepage before we go further.",
    "p3.t": "Build &amp; review",
    "p3.d": "I build the full site and adjust it with your feedback.",
    "p4.t": "Launch &amp; support",
    "p4.d": "Your site goes live on your own domain, and I stay available for updates.",
    "about.eyebrow": "About",
    "about.title": "Hi, I'm Joseph.",
    "about.p1": "I'm a Computer Science student at Notre Dame University – Louaize (NDU), with a minor in Artificial Intelligence and a focus on cybersecurity.",
    "about.p2": "I build websites for local businesses because many great places in Lebanon are hard to find online. My security background means every site I make is built with care: secure connections (HTTPS), regular backups and no unnecessary plugins.",
    "about.p3": "<strong>Why Kiln?</strong> A kiln is an oven that turns raw clay into something solid and lasting. That's what I do for your business online.",
    "contact.title": "Tell me about your business",
    "contact.lead": "Every business is different, so prices depend on what you need. Send me a message for a free quote.",
    "contact.wa": "WhatsApp",
    "contact.email": "Email",
    "contact.area": "Based in",
    "contact.place": "Matn, Lebanon",
    "wa.message": "Hi Joseph, I'm interested in a website for my business.",
    "toggle.label": "العربية",
    "page.title": "Kiln | Web Design for Small Businesses in Lebanon"
  },

  ar: {
    "brand.plain": "Kiln لتصميم المواقع، مع جوزيف يمّين",
    "nav.services": "الخدمات",
    "nav.work": "الأعمال",
    "nav.process": "طريقة العمل",
    "nav.about": "من أنا",
    "nav.contact": "تواصل",
    "cta.short": "راسلني على واتساب",
    "cta.chat": "تواصل عبر واتساب",
    "cta.services": "شاهد أعمالي",
    "cta.email": "أرسل بريدًا إلكترونيًا",
    "hero.eyebrow": "تصميم مواقع للمؤسسات الصغيرة في لبنان",
    "hero.title": "وسائل التواصل تجعلك مرئيًا. <span class=\"hl\">والموقع الإلكتروني يجعلك لا تُنسى.</span>",
    "hero.lead": "أصمّم مواقع سريعة ومناسبة للهاتف للمطاعم والمقاهي والنوادي الرياضية وصالونات التجميل والمتاجر، بالعربية والإنجليزية، ليجدك الناس على Google ويتواصلوا معك بلمسة واحدة.",
    "badge.secure": "آمن منذ البداية",
    "badge.mobile": "مصمَّم للهاتف أولًا",
    "badge.lang": "عربي وإنجليزي",
    "badge.wa": "زر واتساب مدمج",
    "badge.google": "يظهر على Google",
    "why.title": "لديك صفحة على إنستغرام؟ الموقع الإلكتروني لا يزال مهمًا.",
    "why.1.t": "الظهور على Google",
    "why.1.d": "عندما يبحث أحدهم عن «أفضل مقهى قريب مني»، يعرض Google المواقع الإلكترونية وخرائط الأماكن، لا منشورات إنستغرام.",
    "why.2.t": "إجابات فورية لزبائنك",
    "why.2.d": "قائمة الطعام والأسعار وساعات العمل والموقع في مكان واحد، بدل أن تضيع بين المنشورات القديمة والرسائل.",
    "why.3.t": "حضور رقمي تملكه أنت",
    "why.3.d": "قد تتعرّض الحسابات للاختراق وقد تتغيّر الخوارزميات، أما موقعك فيبقى ملكك ويستمر في العمل.",
    "services.eyebrow": "الخدمات",
    "services.title": "كل ما تحتاجه مؤسستك على الإنترنت",
    "s1.t": "موقع لمؤسستك",
    "s1.d": "موقع أنيق وسريع يعرض خدماتك أو قائمتك أو منتجاتك، مع الصور وساعات العمل والموقع.",
    "s2.t": "عربي وإنجليزي",
    "s2.d": "مواقع بلغتين مع تصميم عربي صحيح من اليمين إلى اليسار، لا مجرد نص مترجَم.",
    "s3.t": "واتساب والحجوزات",
    "s3.d": "محادثة واتساب بلمسة واحدة، واتصال مباشر، وطلبات حجز أو شراء بسيطة.",
    "s4.t": "ملف Google التجاري",
    "s4.d": "أنشئ أو أصحّح ظهورك على خرائط Google ليجدك الزبائن القريبون منك.",
    "s5.t": "أساسيات الظهور في البحث (SEO)",
    "s5.d": "عناوين ووصف للصفحات وكلمات بحث محلية لتظهر في عمليات بحث مثل «نادي رياضي في جونية».",
    "s6.t": "خطة صيانة شهرية",
    "s6.d": "تحديث الأسعار وساعات العمل، ونسخ احتياطية، وفحوصات أمان ومراقبة مستمرة حتى لا يتوقّف موقعك من دون علمك.",
    "work.eyebrow": "الأعمال",
    "work.title": "نماذج مواقع",
    "work.lead": "مواقع تجريبية لأربعة أنواع من المؤسسات المحلية، لترى كيف يمكن أن يبدو موقعك.",
    "w1.t": "مطعم ومقهى",
    "w1.d": "قائمة الطعام، الصور، ساعات العمل، الموقع وطلبات عبر واتساب.",
    "w2.t": "نادٍ رياضي",
    "w2.d": "الحصص، خطط الاشتراك، المدرّبون وطلب حصة تجريبية مجانية.",
    "w3.t": "متجر",
    "w3.d": "كتالوج المنتجات، الأسعار، موقع المتجر والطلب عبر واتساب.",
    "w4.t": "صالون تجميل",
    "w4.d": "الخدمات والأسعار، معرض الصور، فريق العمل وطلبات المواعيد.",
    "tag.soon": "النموذج قريبًا",
    "process.eyebrow": "طريقة العمل",
    "process.title": "خطوات بسيطة حتى الإطلاق",
    "p1.t": "محادثة مجانية",
    "p1.d": "أخبرني عن مؤسستك وما تحتاجه، من دون أي التزام.",
    "p2.t": "معاينة التصميم",
    "p2.d": "ترى معاينة لصفحتك الرئيسية قبل أن نكمل.",
    "p3.t": "التنفيذ والمراجعة",
    "p3.d": "أبني الموقع كاملًا وأعدّله بحسب ملاحظاتك.",
    "p4.t": "الإطلاق والدعم",
    "p4.d": "يصبح موقعك متاحًا على نطاقك الخاص، وأبقى متوفرًا للتحديثات.",
    "about.eyebrow": "من أنا",
    "about.title": "مرحبًا، أنا جوزيف.",
    "about.p1": "أنا طالب علوم الحاسوب في جامعة سيدة اللويزة (NDU)، مع تخصص فرعي في الذكاء الاصطناعي واهتمام خاص بالأمن السيبراني.",
    "about.p2": "أصمّم مواقع للمؤسسات المحلية لأن أماكن رائعة كثيرة في لبنان يصعب إيجادها على الإنترنت. وبفضل خلفيتي في الأمن السيبراني، أبني كل موقع بعناية: اتصال آمن (HTTPS)، ونسخ احتياطية منتظمة، ومن دون إضافات غير ضرورية.",
    "about.p3": "<strong>لماذا Kiln؟</strong> كلمة Kiln تعني «فرن» بالإنجليزية، وهو الفرن الذي يحوّل الطين الخام إلى شيء متين يدوم. وهذا ما أفعله لمؤسستك على الإنترنت.",
    "contact.title": "أخبرني عن مؤسستك",
    "contact.lead": "لكل مؤسسة احتياجاتها، لذا تختلف الأسعار بحسب ما تحتاجه. راسلني للحصول على عرض سعر مجاني.",
    "contact.wa": "واتساب",
    "contact.email": "البريد الإلكتروني",
    "contact.area": "المنطقة",
    "contact.place": "المتن، لبنان",
    "wa.message": "مرحبًا جوزيف، أنا مهتم بموقع إلكتروني لمؤسستي.",
    "toggle.label": "English",
    "page.title": "Kiln | مواقع للمؤسسات الصغيرة في لبنان"
  }
};

// Remember the chosen language between visits (storage can be blocked, so it's wrapped).
function loadSavedLang() {
  try { return localStorage.getItem("lang"); } catch (e) { return null; }
}
function saveLang(lang) {
  try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
}

function setLanguage(lang) {
  const t = translations[lang] || translations.en;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t["page.title"];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key] !== undefined) el.innerHTML = t[key];
  });

  // WhatsApp links with a pre-filled message in the current language
  const waUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(t["wa.message"]);
  document.querySelectorAll(".wa-link").forEach((a) => { a.href = waUrl; });

  const toggle = document.getElementById("langToggle");
  toggle.textContent = t["toggle.label"];
  toggle.setAttribute("lang", lang === "ar" ? "en" : "ar");
  toggle.setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل إلى العربية");

  saveLang(lang);
}

document.getElementById("langToggle").addEventListener("click", () => {
  setLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
});

document.getElementById("year").textContent = new Date().getFullYear();

// Start in the saved language, or ?lang=ar in the address, otherwise English.
const params = new URLSearchParams(window.location.search);
setLanguage(params.get("lang") || loadSavedLang() || "en");
