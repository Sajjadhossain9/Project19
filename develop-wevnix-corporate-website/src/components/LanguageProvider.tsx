"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type Lang = "en" | "bn";

interface Translations {
  [key: string]: { en: string; bn: string };
}

const translations: Translations = {
  // Navbar
  "nav.home": { en: "Home", bn: "হোম" },
  "nav.services": { en: "Services", bn: "সেবাসমূহ" },
  "nav.solutions": { en: "Solutions", bn: "সমাধান" },
  "nav.projects": { en: "Projects", bn: "প্রজেক্ট" },
  "nav.pricing": { en: "Pricing", bn: "মূল্য" },
  "nav.faq": { en: "FAQ", bn: "প্রশ্নোত্তর" },
  "nav.contact": { en: "Contact", bn: "যোগাযোগ" },
  "nav.getStarted": { en: "Get Started", bn: "শুরু করুন" },
  
  // Hero
  "hero.badge": { en: "8+ Years • Dhaka, Bangladesh", bn: "৮+ বছর • ঢাকা, বাংলাদেশ" },
  "hero.title": { en: "We Build Software That Grows Your Business", bn: "আমরা এমন সফটওয়্যার তৈরি করি যা আপনার ব্যবসা বাড়ায়" },
  "hero.subtitle": { en: "Websites, mobile apps, AI automation, and e-commerce platforms — delivered fast with transparent BDT pricing and 24/7 support.", bn: "ওয়েবসাইট, মোবাইল অ্যাপ, এআই অটোমেশন এবং ই-কমার্স প্ল্যাটফর্ম — স্বচ্ছ মূল্যে দ্রুত ডেলিভারি এবং ২৪/৭ সাপোর্ট।" },
  "hero.cta1": { en: "Start Your Project", bn: "প্রজেক্ট শুরু করুন" },
  "hero.cta2": { en: "View Pricing", bn: "মূল্য দেখুন" },
  "hero.trust": { en: "Trusted by 100+ businesses", bn: "১০০+ ব্যবসার বিশ্বস্ত" },
  
  // Domain search
  "domain.title": { en: "Find Your Perfect .bd Domain", bn: "আপনার পারফেক্ট .bd ডোমেইন খুঁজুন" },
  "domain.placeholder": { en: "Enter your domain name", bn: "ডোমেইন নাম লিখুন" },
  "domain.search": { en: "Search", bn: "খুঁজুন" },
  "domain.available": { en: "Available", bn: "পাওয়া যাচ্ছে" },
  "domain.taken": { en: "Not Available", bn: "পাওয়া যাচ্ছে না" },
  
  // Services
  "services.title": { en: "Our Services", bn: "আমাদের সেবাসমূহ" },
  "services.subtitle": { en: "End-to-end digital solutions for Bangladeshi and global businesses", bn: "বাংলাদেশী এবং আন্তর্জাতিক ব্যবসার জন্য সম্পূর্ণ ডিজিটাল সমাধান" },
  
  // Why choose
  "why.title": { en: "Why Choose Wevnix", bn: "কেন Wevnix বেছে নিবেন" },
  "why.experience": { en: "8+ Years Experience", bn: "৮+ বছরের অভিজ্ঞতা" },
  "why.support": { en: "24/7 Support", bn: "২৪/৭ সাপোর্ট" },
  "why.delivery": { en: "Fast Delivery", bn: "দ্রুত ডেলিভারি" },
  "why.pricing": { en: "Transparent Pricing", bn: "স্বচ্ছ মূল্য" },
  
  // Process
  "process.title": { en: "Our Process", bn: "আমাদের প্রক্রিয়া" },
  "process.discovery": { en: "Discovery", bn: "আবিষ্কার" },
  "process.planning": { en: "Planning", bn: "পরিকল্পনা" },
  "process.execution": { en: "Execution", bn: "বাস্তবায়ন" },
  "process.support": { en: "Support", bn: "সাপোর্ট" },
  
  // Pricing
  "pricing.title": { en: "Transparent Pricing in BDT", bn: "BDT তে স্বচ্ছ মূল্য" },
  "pricing.subtitle": { en: "No hidden charges. Pay via bKash, Nagad, or Rocket.", bn: "কোনো লুকানো চার্জ নেই। বিকাশ, নগদ বা রকেটে পেমেন্ট করুন।" },
  "pricing.popular": { en: "Most Popular", bn: "সবচেয়ে জনপ্রিয়" },
  "pricing.start": { en: "Get Started", bn: "শুরু করুন" },
  
  // CTA
  "cta.title": { en: "Ready to Build Something Great?", bn: "দারুণ কিছু তৈরি করতে প্রস্তুত?" },
  "cta.subtitle": { en: "Let's discuss your project. Free consultation within 24 hours.", bn: "আপনার প্রজেক্ট নিয়ে আলোচনা করি। ২৪ ঘন্টার মধ্যে ফ্রি কনসালটেশন।" },
  "cta.button": { en: "WhatsApp Us", bn: "হোয়াটসঅ্যাপ করুন" },
  
  // Footer
  "footer.tagline": { en: "Premium software services from Dhaka, Bangladesh", bn: "ঢাকা, বাংলাদেশ থেকে প্রিমিয়াম সফটওয়্যার সেবা" },
  "footer.contact": { en: "Contact", bn: "যোগাযোগ" },
  "footer.services": { en: "Services", bn: "সেবা" },
  "footer.company": { en: "Company", bn: "কোম্পানি" },
};

interface LanguageContextType {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  useEffect(() => {
    const saved = localStorage.getItem("wevnix-lang") as Lang;
    if (saved === "en" || saved === "bn") setLang(saved);
  }, []);

  const changeLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("wevnix-lang", l);
    document.documentElement.lang = l;
  };

  const t = (key: string) => {
    return translations[key]?.[lang] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang: changeLang, t }}>
      <div className={lang === "bn" ? "font-bengali" : ""}>{children}</div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}