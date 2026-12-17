// Shared interface words used by the brand components (header, footer, form).
// Telugu and Hindi need native review before launch (needs_review).
export const UI = {
  en: { skip: 'Skip to content', main: 'Main', language: 'Language', home: 'home', contact: 'Contact', privacy: 'Privacy', terms: 'Terms', honeypot: 'Leave this empty', verified: 'verified', waConvo: 'Example WhatsApp conversation' },
  te: { needs_review: true, skip: 'ప్రధాన విషయానికి వెళ్ళండి', main: 'ప్రధాన మెనూ', language: 'భాష', home: 'హోమ్', contact: 'సంప్రదించండి', privacy: 'గోప్యత', terms: 'నిబంధనలు', honeypot: 'దీన్ని ఖాళీగా వదలండి', verified: 'ధృవీకరించబడింది', waConvo: 'ఉదాహరణ WhatsApp సంభాషణ' },
  hi: { needs_review: true, skip: 'मुख्य सामग्री पर जाएँ', main: 'मुख्य मेनू', language: 'भाषा', home: 'होम', contact: 'संपर्क', privacy: 'गोपनीयता', terms: 'शर्तें', honeypot: 'इसे ख़ाली छोड़ें', verified: 'सत्यापित', waConvo: 'उदाहरण WhatsApp बातचीत' }
};
export const ui = (lang = 'en') => UI[lang] ?? UI.en;
