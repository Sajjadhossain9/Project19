"use client";

import { useLanguage } from "@/components/LanguageProvider";

const solutions = [
  { 
    slug: "school",
    titleEn: "School Management System",
    titleBn: "স্কুল ম্যানেজমেন্ট সিস্টেম",
    descEn: "Complete ERP for schools with attendance, fees, exams, and parent portal",
    descBn: "উপস্থিতি, ফি, পরীক্ষা এবং অভিভাবক পোর্টাল সহ সম্পূর্ণ ERP",
    features: ["Student admission", "Attendance tracking", "Fee collection (bKash)", "Exam results", "SMS notifications", "Parent app"]
  },
  {
    slug: "college",
    titleEn: "College ERP",
    titleBn: "কলেজ ইআরপি",
    descEn: "Advanced system for colleges with departments, courses, and grading",
    descBn: "বিভাগ, কোর্স এবং গ্রেডিং সহ কলেজের জন্য",
    features: ["Department management", "Course enrollment", "GPA calculation", "ID cards", "Library system", "Alumni portal"]
  },
  {
    slug: "madrasa",
    titleEn: "Madrasa Management",
    titleBn: "মাদ্রাসা ম্যানেজমেন্ট",
    descEn: "Specialized for Islamic institutions with Hifz tracking",
    descBn: "হিফজ ট্র্যাকিং সহ ইসলামিক প্রতিষ্ঠানের জন্য",
    features: ["Hifz progress", "Nazera tracking", "Monthly billing", "Teacher attendance", "Donation management", "Bangla/Arabic support"]
  },
  {
    slug: "billing",
    titleEn: "Billing & Inventory",
    titleBn: "বিলিং ও ইনভেন্টরি",
    descEn: "POS and inventory for shops and SMEs",
    descBn: "দোকান এবং SME এর জন্য POS",
    features: ["POS billing", "Stock management", "Barcode", "Daily reports", "Customer due", "bKash integration"]
  },
  {
    slug: "ecommerce",
    titleEn: "E-commerce Platform",
    titleBn: "ই-কমার্স প্ল্যাটফর্ম",
    descEn: "Full online store with Bangladeshi payment gateways",
    descBn: "বাংলাদেশী পেমেন্ট সহ অনলাইন স্টোর",
    features: ["Product catalog", "bKash/Nagad/Rocket", "Pathao delivery", "Inventory sync", "Order management", "Mobile app"]
  },
];

export default function SolutionsPage() {
  const { lang } = useLanguage();
  
  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h1 className="text-[36px] sm:text-[44px] font-bold tracking-[-0.02em] mb-4">
            {lang === "bn" ? "রেডিমেড সমাধান" : "Industry Solutions"}
          </h1>
          <p className="text-[17px] text-zinc-600 dark:text-zinc-400">
            {lang === "bn" ? "৭ দিনে ডিপ্লয়, ট্রেনিং সহ" : "Deploy in 7 days. Built for Bangladesh with bKash, Nagad, and Bangla support."}
          </p>
        </div>

        <div className="space-y-6">
          {solutions.map((sol) => (
            <div key={sol.slug} className="group p-[1px] rounded-[24px] bg-gradient-to-r from-zinc-200 dark:from-zinc-800 via-transparent to-transparent hover:from-violet-500/30 transition">
              <div className="bg-white dark:bg-zinc-950 rounded-[23px] p-8">
                <div className="grid lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-1">
                    <h3 className="text-2xl font-bold mb-2">{lang === "bn" ? sol.titleBn : sol.titleEn}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-4">{lang === "bn" ? sol.descBn : sol.descEn}</p>
                    <a href="/contact" className="inline-flex items-center gap-1.5 text-sm font-medium text-violet-600 hover:gap-2 transition-all">
                      Get demo <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5-5 5 5"/></svg>
                    </a>
                  </div>
                  <div className="lg:col-span-2">
                    <div className="grid sm:grid-cols-2 gap-2.5">
                      {sol.features.map(f => (
                        <div key={f} className="flex items-center gap-2.5 p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/50">
                          <div className="w-1.5 h-1.5 rounded-full bg-violet-600"></div>
                          <span className="text-sm">{f}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}