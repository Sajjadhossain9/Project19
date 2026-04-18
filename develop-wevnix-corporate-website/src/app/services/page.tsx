"use client";

import { useLanguage } from "@/components/LanguageProvider";

const allServices = [
  { cat: "Development", items: [
    { en: "Web Development", bn: "ওয়েব ডেভেলপমেন্ট", desc: "Next.js, React, Node.js applications" },
    { en: "Mobile Apps", bn: "মোবাইল অ্যাপ", desc: "iOS, Android, Flutter, React Native" },
    { en: "Custom Software", bn: "কাস্টম সফটওয়্যার", desc: "Tailored business solutions" },
    { en: "Web Applications", bn: "ওয়েব অ্যাপ্লিকেশন", desc: "SaaS, dashboards, portals" },
    { en: "WordPress", bn: "ওয়ার্ডপ্রেস", desc: "Themes, plugins, maintenance" },
  ]},
  { cat: "E-commerce", items: [
    { en: "E-commerce Development", bn: "ই-কমার্স ডেভেলপমেন্ট", desc: "Shopify, WooCommerce, custom" },
    { en: "Payment Integration", bn: "পেমেন্ট ইন্টিগ্রেশন", desc: "bKash, Nagad, Rocket, SSLCommerz" },
  ]},
  { cat: "AI & Automation", items: [
    { en: "AI Automation", bn: "এআই অটোমেশন", desc: "Workflow automation, RPA" },
    { en: "Chatbots", bn: "চ্যাটবট", desc: "WhatsApp, website, Facebook bots" },
    { en: "Python Automation", bn: "পাইথন অটোমেশন", desc: "Scripts, data processing" },
    { en: "Machine Learning", bn: "মেশিন লার্নিং", desc: "Predictive models, AI features" },
  ]},
  { cat: "Design & Marketing", items: [
    { en: "UI/UX Design", bn: "UI/UX ডিজাইন", desc: "Figma, user research, prototyping" },
    { en: "Digital Marketing", bn: "ডিজিটাল মার্কেটিং", desc: "Strategy, campaigns, growth" },
    { en: "SEO", bn: "এসইও", desc: "On-page, technical, local SEO" },
    { en: "Social Media Ads", bn: "সোশ্যাল মিডিয়া অ্যাড", desc: "Facebook, Instagram, Google Ads" },
  ]},
  { cat: "Data & BI", items: [
    { en: "Data Analysis", bn: "ডেটা অ্যানালাইসিস", desc: "Insights, reporting" },
    { en: "Dashboards", bn: "ড্যাশবোর্ড", desc: "Real-time analytics" },
    { en: "Business Intelligence", bn: "বিজনেস ইন্টেলিজেন্স", desc: "Power BI, Tableau" },
    { en: "Data Processing", bn: "ডেটা প্রসেসিং", desc: "ETL, pipelines" },
  ]},
  { cat: "Infrastructure", items: [
    { en: "API Development", bn: "এপিআই ডেভেলপমেন্ট", desc: "REST, GraphQL" },
    { en: "Database Design", bn: "ডাটাবেস ডিজাইন", desc: "PostgreSQL, MySQL, MongoDB" },
    { en: "Domain & Hosting", bn: "ডোমেইন ও হোস্টিং", desc: ".bd domains, VPS, cloud" },
    { en: "Migration", bn: "মাইগ্রেশন", desc: "Platform, data migration" },
    { en: "Optimization", bn: "অপটিমাইজেশন", desc: "Speed, performance tuning" },
    { en: "Maintenance", bn: "মেইনটেনেন্স", desc: "24/7 support, updates" },
  ]},
];

export default function ServicesPage() {
  const { lang } = useLanguage();
  
  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h1 className="text-[36px] sm:text-[44px] font-bold tracking-[-0.02em] mb-4">
            {lang === "bn" ? "আমাদের সেবাসমূহ" : "Complete Digital Services"}
          </h1>
          <p className="text-[17px] text-zinc-600 dark:text-zinc-400 leading-relaxed">
            {lang === "bn" 
              ? "ওয়েব থেকে এআই পর্যন্ত — বাংলাদেশী ব্যবসার জন্য সবকিছু"
              : "From web to AI — everything your Bangladeshi business needs to grow online"}
          </p>
        </div>

        <div className="space-y-14">
          {allServices.map((group) => (
            <div key={group.cat}>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-5">{group.cat}</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((service) => (
                  <div key={service.en} className="group p-6 rounded-[20px] border border-zinc-200 dark:border-zinc-800 hover:border-violet-500/50 hover:bg-violet-50/30 dark:hover:bg-violet-950/20 transition">
                    <h3 className="font-semibold text-[17px] mb-1.5">{lang === "bn" ? service.bn : service.en}</h3>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 sm:p-12 rounded-[28px] bg-zinc-950 text-white text-center">
          <h3 className="text-2xl font-bold mb-3">{lang === "bn" ? "কাস্টম প্রজেক্ট?" : "Need a custom solution?"}</h3>
          <p className="text-zinc-400 mb-6 max-w-xl mx-auto">
            {lang === "bn" ? "আপনার প্রয়োজন অনুযায়ী আমরা তৈরি করি" : "We build exactly what you need. Free consultation in Bangla or English."}
          </p>
          <a href="/contact" className="inline-flex px-6 py-3 rounded-xl bg-white text-zinc-900 font-medium hover:bg-zinc-100 transition">
            {lang === "bn" ? "যোগাযোগ করুন" : "Get Free Quote"}
          </a>
        </div>
      </div>
    </div>
  );
}