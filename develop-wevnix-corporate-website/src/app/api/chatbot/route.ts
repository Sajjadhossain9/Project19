import { NextRequest, NextResponse } from "next/server";

const responses = {
  en: {
    pricing: "Our pricing starts at ৳15,000 for basic websites. E-commerce from ৳45,000. Mobile apps from ৳80,000. All prices in BDT with no hidden charges. We accept bKash, Nagad, and Rocket. Want a custom quote?",
    services: "We offer: Web Development, Mobile Apps, E-commerce, AI Automation & Chatbots, UI/UX Design, SEO & Digital Marketing, Custom Software, WordPress, API Integration, and more. Which service interests you?",
    contact: "📍 Dhaka, Bangladesh\n📞 01791453443, 01761007535\n💬 WhatsApp: wa.me/8801791453443\n✉️ hello@wevnix.com\nWe're available 24/7!",
    domain: "We help register .bd, .com.bd, .org.bd domains. Prices: .com ~৳1,200/yr, .com.bd ~৳2,500/2yrs. Includes free DNS setup. Want to check availability?",
    default: "I'm here to help! Ask me about pricing, services, portfolio, or contact details. For instant support, WhatsApp us at 01791453443.",
  },
  bn: {
    pricing: "আমাদের মূল্য শুরু ৳১৫,০০০ থেকে বেসিক ওয়েবসাইটের জন্য। ই-কমার্স ৳৪৫,০০০ থেকে। মোবাইল অ্যাপ ৳৮০,০০০ থেকে। সব মূল্য BDT তে, কোনো লুকানো চার্জ নেই। বিকাশ, নগদ, রকেট গ্রহণ করি।",
    services: "আমরা দিই: ওয়েব ডেভেলপমেন্ট, মোবাইল অ্যাপ, ই-কমার্স, এআই অটোমেশন, UI/UX ডিজাইন, SEO, কাস্টম সফটওয়্যার, WordPress। কোন সেবা চান?",
    contact: "📍 ঢাকা, বাংলাদেশ\n📞 ০১৭৯১৪৫৩৪৪৩, ০১৭৬১০০৭৫৩৫\n💬 WhatsApp: wa.me/8801791453443\n✉️ hello@wevnix.com\n২৪/৭ সাপোর্ট!",
    domain: "আমরা .bd, .com.bd ডোমেইন রেজিস্ট্রেশন করি। .com ~৳১,২০০/বছর, .com.bd ~৳২,৫০০/২বছর। ফ্রি DNS সেটআপ।",
    default: "আমি সাহায্য করতে প্রস্তুত! মূল্য, সেবা, বা যোগাযোগ সম্পর্কে জিজ্ঞাসা করুন। দ্রুত সাপোর্টের জন্য WhatsApp: ০১৭৯১৪৫৩৪৪৩",
  }
};

export async function POST(req: NextRequest) {
  const { message, lang = "en" } = await req.json();
  const text = (message || "").toLowerCase();
  const l = lang === "bn" ? "bn" : "en";
  const r = responses[l];

  let reply = r.default;

  if (text.includes("price") || text.includes("cost") || text.includes("৳") || text.includes("মূল্য") || text.includes("দাম")) {
    reply = r.pricing;
  } else if (text.includes("service") || text.includes("what do") || text.includes("সেবা") || text.includes("কাজ")) {
    reply = r.services;
  } else if (text.includes("contact") || text.includes("phone") || text.includes("whatsapp") || text.includes("যোগাযোগ") || text.includes("ফোন")) {
    reply = r.contact;
  } else if (text.includes("domain") || text.includes(".bd") || text.includes("ডোমেইন")) {
    reply = r.domain;
  } else if (text.includes("hello") || text.includes("hi") || text.includes("হ্যালো") || text.includes("সালাম")) {
    reply = l === "bn" ? "ওয়ালাইকুম আসসালাম! কিভাবে সাহায্য করতে পারি?" : "Hello! How can I help you with your project today?";
  } else if (text.includes("portfolio") || text.includes("project") || text.includes("কাজের")) {
    reply = l === "bn"
      ? "আমাদের কাজ: aimconstructiondesign.com, madrasahdarulhuda.com, aaubdroneclub.com। বিস্তারিত দেখতে Projects পেজ দেখুন।"
      : "Our recent work: aimconstructiondesign.com, madrasahdarulhuda.com, aaubdroneclub.com, aaubdbf.com. See Projects page for more.";
  }

  // Simulate thinking time
  await new Promise(r => setTimeout(r, 600 + Math.random() * 400));

  return NextResponse.json({ reply });
}