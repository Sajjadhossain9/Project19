"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

const faqs = [
  { qEn: "How much does a website cost in Bangladesh?", qBn: "বাংলাদেশে ওয়েবসাইটের খরচ কত?", aEn: "Our basic websites start at ৳15,000, business sites at ৳45,000, and e-commerce at ৳65,000. All prices include domain (.com free 1st year), hosting, and training. No hidden charges.", aBn: "বেসিক ওয়েবসাইট ৳১৫,০০০ থেকে শুরু, বিজনেস ৳৪৫,০০০, ই-কমার্স ৳৬৫,০০০। সব মূল্যে ডোমেইন, হোস্টিং ও ট্রেনিং অন্তর্ভুক্ত।" },
  { qEn: "Do you accept bKash/Nagad payment?", qBn: "বিকাশ/নগদ পেমেন্ট নেন?", aEn: "Yes! We accept bKash, Nagad, Rocket, and bank transfer. 50% advance to start, 50% on delivery.", aBn: "হ্যাঁ! বিকাশ, নগদ, রকেট এবং ব্যাংক ট্রান্সফার গ্রহণ করি। ৫০% অগ্রিম, ৫০% ডেলিভারিতে।" },
  { qEn: "How long does it take to build?", qBn: "কত দিন লাগে?", aEn: "Basic website: 7-10 days. Business site: 14-21 days. E-commerce: 21-30 days. Custom software: 30-60 days depending on features.", aBn: "বেসিক: ৭-১০ দিন, বিজনেস: ১৪-২১ দিন, ই-কমার্স: ২১-৩০ দিন।" },
  { qEn: "Do you provide .bd domain registration?", qBn: ".bd ডোমেইন রেজিস্ট্রেশন করেন?", aEn: "Yes, we handle .bd, .com.bd, .org.bd, .net.bd domains. Requires NID/trade license. Takes 3-7 days for BTCL approval.", aBn: "হ্যাঁ, .bd, .com.bd ডোমেইন করি। NID/ট্রেড লাইসেন্স লাগে। ৩-৭ দিন সময় লাগে।" },
  { qEn: "What about maintenance and support?", qBn: "মেইনটেনেন্স সাপোর্ট আছে?", aEn: "All projects include 3-12 months free support. After that, maintenance starts at ৳2,000/month. We provide 24/7 WhatsApp support.", aBn: "সব প্রজেক্টে ৩-১২ মাস ফ্রি সাপোর্ট। পরে ৳২,০০০/মাস থেকে। ২৪/৭ WhatsApp সাপোর্ট।" },
  { qEn: "Can you build mobile apps?", qBn: "মোবাইল অ্যাপ বানান?", aEn: "Yes, we build Android and iOS apps using Flutter and React Native. Prices start at ৳80,000 for basic apps.", aBn: "হ্যাঁ, Flutter এবং React Native দিয়ে Android ও iOS অ্যাপ বানাই। ৳৮০,০০০ থেকে শুরু।" },
];

export default function FAQPage() {
  const { lang } = useLanguage();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-[36px] sm:text-[44px] font-bold tracking-[-0.02em] mb-4">
            {lang === "bn" ? "প্রশ্নোত্তর" : "Frequently Asked Questions"}
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            {lang === "bn" ? "সাধারণ প্রশ্নের উত্তর" : "Everything you need to know about working with Wevnix"}
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-zinc-200 dark:border-zinc-800 rounded-[16px] overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition"
              >
                <span className="font-medium pr-4">{lang === "bn" ? faq.qBn : faq.qEn}</span>
                <svg width="18" height="18" className={`shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6"/></svg>
              </button>
              {open === i && (
                <div className="px-5 pb-4 text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                  {lang === "bn" ? faq.aBn : faq.aEn}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 rounded-[20px] bg-zinc-50 dark:bg-zinc-900/50">
          <h3 className="font-semibold mb-2">{lang === "bn" ? "আরও প্রশ্ন?" : "Still have questions?"}</h3>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-4">{lang === "bn" ? "WhatsApp এ মেসেজ করুন" : "Chat with us on WhatsApp — we reply in 5 minutes"}</p>
          <a href="https://wa.me/8801791453443" className="inline-flex px-4 py-2 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 text-sm font-medium">WhatsApp Us</a>
        </div>
      </div>
    </div>
  );
}