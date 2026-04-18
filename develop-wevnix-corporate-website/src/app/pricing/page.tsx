import { db } from "@/db";
import { pricingPlans } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

async function getPricing() {
  try {
    const plans = await db.select().from(pricingPlans).where(eq(pricingPlans.active, true)).orderBy(pricingPlans.sortOrder);
    if (plans.length === 0) {
      // Return defaults if DB empty
      return [
        { id: 1, slug: "starter", nameEn: "Starter Website", nameBn: "স্টার্টার ওয়েবসাইট", priceBdt: 15000, originalPriceBdt: 20000, featuresEn: ["5 Pages", "Mobile Responsive", "Contact Form", "Basic SEO", "1 Year Support", "Free .com domain"], featuresBn: ["৫ পৃষ্ঠা", "মোবাইল রেসপন্সিভ", "যোগাযোগ ফর্ম", "বেসিক এসইও", "১ বছর সাপোর্ট"], popular: false, category: "web" },
        { id: 2, slug: "business", nameEn: "Business Pro", nameBn: "বিজনেস প্রো", priceBdt: 45000, originalPriceBdt: 60000, featuresEn: ["15 Pages", "E-commerce Ready", "bKash/Nagad Integration", "CMS Dashboard", "Advanced SEO", "Speed Optimization", "3 Months Support"], featuresBn: ["১৫ পৃষ্ঠা", "ই-কমার্স", "বিকাশ/নগদ", "সিএমএস", "অ্যাডভান্সড এসইও"], popular: true, category: "web" },
        { id: 3, slug: "premium", nameEn: "Premium Custom", nameBn: "প্রিমিয়াম কাস্টম", priceBdt: 85000, originalPriceBdt: null, featuresEn: ["Unlimited Pages", "Custom Features", "Mobile App API", "AI Chatbot", "Priority Support", "6 Months Free Maintenance"], featuresBn: ["আনলিমিটেড", "কাস্টম ফিচার", "মোবাইল API", "এআই চ্যাটবট"], popular: false, category: "web" },
        { id: 4, slug: "ecom", nameEn: "E-commerce", nameBn: "ই-কমার্স", priceBdt: 65000, originalPriceBdt: 80000, featuresEn: ["Product Catalog", "Cart & Checkout", "bKash/Nagad/Rocket", "Inventory Management", "Order Tracking", "Admin Panel"], featuresBn: ["প্রোডাক্ট", "কার্ট", "পেমেন্ট", "ইনভেন্টরি"], popular: false, category: "ecommerce" },
      ];
    }
    return plans;
  } catch {
    return [];
  }
}

export default async function PricingPage() {
  const plans = await getPricing();
  
  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto text-center mb-14">
          <h1 className="text-[36px] sm:text-[44px] font-bold tracking-[-0.02em] mb-4">Transparent Pricing in BDT</h1>
          <p className="text-[17px] text-zinc-600 dark:text-zinc-400">No hidden charges. 50% advance, 50% on delivery. Pay via bKash, Nagad, or Rocket.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {plans.map((plan) => (
            <div key={plan.id} className={`relative rounded-[24px] border ${plan.popular ? "border-violet-500 shadow-xl shadow-violet-500/10" : "border-zinc-200 dark:border-zinc-800"} bg-white dark:bg-zinc-950 p-[1px]`}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-violet-600 text-white text-xs font-medium">Most Popular</div>
              )}
              <div className="p-6 h-full">
                <h3 className="font-semibold text-lg mb-1">{plan.nameEn}</h3>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-[32px] font-bold">৳{plan.priceBdt.toLocaleString('en-BD')}</span>
                </div>
                {plan.originalPriceBdt && (
                  <div className="text-sm text-zinc-500 line-through mb-4">৳{plan.originalPriceBdt.toLocaleString('en-BD')}</div>
                )}
                
                <ul className="space-y-2.5 mb-6">
                  {(plan.featuresEn || []).map((f) => (
                    <li key={f} className="flex gap-2 text-[14px]">
                      <svg width="16" height="16" className="text-green-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 8l3 3 6-6"/></svg>
                      <span className="text-zinc-700 dark:text-zinc-300">{f}</span>
                    </li>
                  ))}
                </ul>
                
                <a href={`/contact?plan=${plan.slug}`} className={`block text-center py-2.5 rounded-xl font-medium transition ${plan.popular ? "bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 hover:opacity-90" : "border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-900"}`}>
                  Choose Plan
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 p-6 rounded-[20px] bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
            {[
              { title: "Payment Methods", desc: "bKash, Nagad, Rocket, Bank Transfer" },
              { title: "What's Included", desc: "Source code, training, 1yr domain & hosting*" },
              { title: "Delivery Time", desc: "7-21 days depending on scope" },
            ].map((item) => (
              <div key={item.title} className="text-center sm:text-left">
                <div className="font-semibold text-sm mb-1">{item.title}</div>
                <div className="text-xs text-zinc-600 dark:text-zinc-400">{item.desc}</div>
              </div>
            ))}
          </div>
          
          <p className="text-center text-xs text-zinc-500 mt-6">*Domain .com free for 1st year on Business & Premium plans. .bd domains at cost. No hidden charges — ever.</p>
        </div>
      </div>
    </div>
  );
}