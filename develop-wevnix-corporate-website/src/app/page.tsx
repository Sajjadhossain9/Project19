"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import DomainSearch from "@/components/DomainSearch";

const services = [
  { icon: "💻", titleEn: "Web Development", titleBn: "ওয়েব ডেভেলপমেন্ট", desc: "Next.js, React, WordPress" },
  { icon: "📱", titleEn: "Mobile Apps", titleBn: "মোবাইল অ্যাপ", desc: "iOS, Android, Flutter" },
  { icon: "🛒", titleEn: "E-commerce", titleBn: "ই-কমার্স", desc: "Shopify, WooCommerce" },
  { icon: "🤖", titleEn: "AI Automation", titleBn: "এআই অটোমেশন", desc: "Chatbots, Workflows" },
  { icon: "🎨", titleEn: "UI/UX Design", titleBn: "UI/UX ডিজাইন", desc: "Figma, Prototyping" },
  { icon: "📈", titleEn: "Digital Marketing", titleBn: "ডিজিটাল মার্কেটিং", desc: "SEO, Ads, Social" },
];

const solutions = [
  { titleEn: "School Management", titleBn: "স্কুল ম্যানেজমেন্ট", points: ["Attendance", "Fees", "Results"] },
  { titleEn: "Madrasa System", titleBn: "মাদ্রাসা সিস্টেম", points: ["Hifz tracking", "Billing", "SMS"] },
  { titleEn: "E-commerce Platform", titleBn: "ই-কমার্স প্ল্যাটফর্ম", points: ["bKash/Nagad", "Inventory", "Orders"] },
];

const projects = [
  { title: "AIM Construction", url: "https://aimconstructiondesign.com", tag: "Construction" },
  { title: "Madrasah Darul Huda", url: "https://madrasahdarulhuda.com", tag: "Education" },
  { title: "AAUB Drone Club", url: "https://aaubdroneclub.com", tag: "Community" },
  { title: "AAUB Debate", url: "https://aaubdbf.com", tag: "Organization" },
];

export default function Home() {
  const { t, lang } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-violet-50/80 via-white to-white dark:from-violet-950/20 dark:via-zinc-950 dark:to-zinc-950" />
          <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-violet-400/20 to-fuchsia-400/20 blur-3xl" />
        </div>
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 lg:pt-20 lg:pb-28">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {t("hero.badge")}
            </div>
            
            <h1 className="text-[2.5rem] sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.02em] leading-[1.1] mb-5">
              {t("hero.title")}
            </h1>
            <p className="text-[17px] sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl mx-auto mb-9">
              {t("hero.subtitle")}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-14">
              <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium shadow-lg shadow-zinc-900/20 hover:translate-y-[-1px] transition">
                {t("hero.cta1")}
                <svg className="ml-1.5" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12l5-5 7 7"/></svg>
              </Link>
              <Link href="/pricing" className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-zinc-300 dark:border-zinc-700 font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 transition">
                {t("hero.cta2")}
              </Link>
            </div>

            <DomainSearch />
            
            <div className="mt-10 flex items-center justify-center gap-6 text-xs text-zinc-500">
              <div className="flex items-center gap-1.5"><span>✓</span> {t("hero.trust")}</div>
              <div className="flex items-center gap-1.5"><span>✓</span> No hidden fees</div>
              <div className="flex items-center gap-1.5"><span>✓</span> 24/7 support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 lg:py-24 border-t border-zinc-100 dark:border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <h2 className="text-[28px] sm:text-[32px] font-bold tracking-tight mb-3">{t("services.title")}</h2>
            <p className="text-zinc-600 dark:text-zinc-400">{t("services.subtitle")}</p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((s) => (
              <div key={s.titleEn} className="group relative p-[1px] rounded-[20px] bg-gradient-to-b from-zinc-200 dark:from-zinc-800 to-transparent hover:from-violet-500/50 transition">
                <div className="relative h-full bg-white dark:bg-zinc-950 rounded-[19px] p-6 hover:bg-zinc-50/50 dark:hover:bg-zinc-900/50 transition">
                  <div className="text-3xl mb-3">{s.icon}</div>
                  <h3 className="font-semibold text-[17px] mb-1.5">{lang === "bn" ? s.titleBn : s.titleEn}</h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Link href="/services" className="inline-flex items-center text-sm font-medium text-violet-600 dark:text-violet-400 hover:gap-1.5 gap-1 transition-all">
              View all 25+ services
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l5 5-5 5M4 10h10"/></svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Solutions */}
      <section className="py-16 lg:py-24 bg-zinc-50 dark:bg-zinc-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-[28px] sm:text-[32px] font-bold tracking-tight mb-4">Industry Solutions</h2>
              <p className="text-zinc-600 dark:text-zinc-400 mb-8 leading-relaxed">
                Ready-made systems for Bangladeshi institutions. Deploy in 7 days with training and 1-year support.
              </p>
              <div className="space-y-4">
                {solutions.map((sol) => (
                  <div key={sol.titleEn} className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                    <div className="w-11 h-11 rounded-xl bg-violet-100 dark:bg-violet-950 grid place-items-center shrink-0">
                      <svg width="20" height="20" className="text-violet-600" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M12 5v14M5 12h14"/></svg>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{lang === "bn" ? sol.titleBn : sol.titleEn}</h4>
                      <div className="flex gap-2">
                        {sol.points.map(p => (
                          <span key={p} className="text-xs px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">{p}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-[4/3] rounded-[28px] bg-gradient-to-br from-violet-600 to-fuchsia-600 p-[1px] shadow-2xl">
                <div className="h-full w-full rounded-[27px] bg-zinc-950 grid place-items-center p-8">
                  <div className="text-center text-white">
                    <div className="text-5xl font-bold mb-2">100+</div>
                    <div className="text-zinc-400 mb-6">Projects Delivered</div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div><div className="font-semibold">8+</div><div className="text-zinc-500">Years</div></div>
                      <div><div className="font-semibold">24/7</div><div className="text-zinc-500">Support</div></div>
                      <div><div className="font-semibold">50ms</div><div className="text-zinc-500">Avg speed</div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[28px] sm:text-[32px] font-bold tracking-tight mb-12">{t("why.title")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "⚡", title: t("why.experience"), desc: "Since 2016" },
              { icon: "🛟", title: t("why.support"), desc: "WhatsApp & call" },
              { icon: "🚀", title: t("why.delivery"), desc: "7-21 days" },
              { icon: "💎", title: t("why.pricing"), desc: "BDT, bKash/Nagad" },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="text-3xl mb-3">{item.icon}</div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 lg:py-20 bg-zinc-50 dark:bg-zinc-950/50 border-y border-zinc-100 dark:border-zinc-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-[28px] sm:text-[32px] font-bold tracking-tight mb-12">{t("process.title")}</h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { step: "01", name: t("process.discovery"), desc: "Understand goals" },
              { step: "02", name: t("process.planning"), desc: "Scope & design" },
              { step: "03", name: t("process.execution"), desc: "Build & test" },
              { step: "04", name: t("process.support"), desc: "Launch & maintain" },
            ].map((p) => (
              <div key={p.step} className="relative">
                <div className="text-[56px] font-bold text-zinc-100 dark:text-zinc-900 leading-none">{p.step}</div>
                <div className="-mt-6 relative">
                  <h4 className="font-semibold mb-1">{p.name}</h4>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-[28px] sm:text-[32px] font-bold tracking-tight mb-2">Recent Work</h2>
              <p className="text-zinc-600 dark:text-zinc-400">Live projects built for Bangladeshi clients</p>
            </div>
            <Link href="/projects" className="hidden sm:inline-flex text-sm font-medium text-violet-600 hover:underline">View all</Link>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {projects.map((p) => (
              <a key={p.url} href={p.url} target="_blank" rel="noopener" className="group relative aspect-[4/3] overflow-hidden rounded-[20px] border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-zinc-900/20 to-transparent opacity-0 group-hover:opacity-100 transition" />
                <div className="absolute inset-0 grid place-items-center">
                  <div className="text-center p-4">
                    <div className="inline-flex px-2.5 py-1 rounded-full bg-white/90 dark:bg-zinc-800 text-xs font-medium mb-2">{p.tag}</div>
                    <div className="font-semibold group-hover:text-white transition">{p.title}</div>
                    <div className="text-xs text-zinc-500 group-hover:text-zinc-300 mt-1 truncate max-w-[200px] mx-auto">{p.url.replace("https://", "")}</div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-16 lg:py-24 bg-zinc-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-12">
            <h2 className="text-[28px] sm:text-[32px] font-bold tracking-tight mb-3">{t("pricing.title")}</h2>
            <p className="text-zinc-400">{t("pricing.subtitle")}</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {[
              { name: "Starter", price: "15,000", features: ["5 pages", "Mobile responsive", "Contact form", "1 year support"] },
              { name: "Business", price: "45,000", popular: true, features: ["15 pages", "E-commerce", "bKash/Nagad", "CMS + Training"] },
              { name: "Premium", price: "85,000", features: ["Unlimited pages", "Custom features", "Mobile app", "Priority support"] },
            ].map((plan) => (
              <div key={plan.name} className={`relative rounded-[24px] p-[1px] ${plan.popular ? "bg-gradient-to-b from-violet-500 to-fuchsia-500" : "bg-zinc-800"}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-xs font-medium">{t("pricing.popular")}</div>
                )}
                <div className="h-full bg-zinc-950 rounded-[23px] p-7">
                  <h3 className="text-xl font-semibold mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 mb-5">
                    <span className="text-3xl font-bold">৳{plan.price}</span>
                    <span className="text-zinc-500 text-sm">/ project</span>
                  </div>
                  <ul className="space-y-2.5 mb-7">
                    {plan.features.map(f => (
                      <li key={f} className="flex items-center gap-2 text-sm text-zinc-300">
                        <svg width="16" height="16" className="text-violet-500 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 8l3 3 6-6"/></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/contact" className={`block text-center py-2.5 rounded-xl font-medium transition ${plan.popular ? "bg-white text-zinc-900 hover:bg-zinc-100" : "bg-zinc-900 hover:bg-zinc-800 border border-zinc-800"}`}>
                    {t("pricing.start")}
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <p className="text-center text-xs text-zinc-500 mt-8">✓ No hidden charges • ✓ Pay via bKash, Nagad, Rocket • ✓ 50% advance, 50% on delivery</p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-[28px] sm:text-[36px] font-bold tracking-tight mb-3">{t("cta.title")}</h2>
          <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-xl mx-auto">{t("cta.subtitle")}</p>
          <a href="https://wa.me/8801791453443" target="_blank" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] text-white font-medium shadow-lg shadow-green-600/20 hover:translate-y-[-1px] transition">
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 32 32"><path d="M16 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.71 6.4L3.2 28.8l6.54-1.72c1.88 1.02 4 1.56 6.26 1.56h.01c7.06 0 12.8-5.74 12.8-12.8S23.06 3.2 16 3.2z"/></svg>
            {t("cta.button")}
          </a>
        </div>
      </section>
    </div>
  );
}