"use client";

import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";

export default function ContactPage() {
  const { lang } = useLanguage();
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setDone(true);
      setForm({ name: "", email: "", phone: "", service: "", message: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <h1 className="text-[36px] sm:text-[44px] font-bold tracking-[-0.02em] mb-4">
              {lang === "bn" ? "যোগাযোগ করুন" : "Let's build together"}
            </h1>
            <p className="text-[17px] text-zinc-600 dark:text-zinc-400 mb-10">
              {lang === "bn" ? "২৪ ঘন্টার মধ্যে উত্তর দেব" : "Free consultation within 24 hours. Tell us about your project."}
            </p>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-violet-100 dark:bg-violet-950 grid place-items-center shrink-0">
                  <svg width="20" height="20" className="text-violet-600" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 8l7.9 5.3a2 2 0 002.2 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <div className="font-medium mb-0.5">Email</div>
                  <a href="mailto:hello@wevnix.com" className="text-zinc-600 dark:text-zinc-400 hover:text-violet-600">hello@wevnix.com</a>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-green-100 dark:bg-green-950 grid place-items-center shrink-0">
                  <svg width="20" height="20" className="text-green-600" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                </div>
                <div>
                  <div className="font-medium mb-0.5">Phone / WhatsApp</div>
                  <div className="text-zinc-600 dark:text-zinc-400">01791453443 • 01761007535</div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-zinc-100 dark:bg-zinc-900 grid place-items-center shrink-0">
                  <svg width="20" height="20" className="text-zinc-600" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M17.656 16.656L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                </div>
                <div>
                  <div className="font-medium mb-0.5">Location</div>
                  <div className="text-zinc-600 dark:text-zinc-400">Dhaka, Bangladesh • Serving worldwide</div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-5 rounded-2xl bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm font-medium">Available now</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400">Average response time: 12 minutes on WhatsApp</p>
            </div>
          </div>

          <div>
            {done ? (
              <div className="h-full grid place-items-center p-12 rounded-[24px] border border-green-200 dark:border-green-900 bg-green-50/50 dark:bg-green-950/20 text-center">
                <div>
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-green-600 grid place-items-center">
                    <svg width="28" height="28" className="text-white" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Message sent!</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-6">We'll contact you within 2 hours.</p>
                  <button onClick={() => setDone(false)} className="text-sm font-medium text-violet-600 hover:underline">Send another message</button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} className="p-[1px] rounded-[24px] bg-gradient-to-b from-zinc-200 dark:from-zinc-800 to-transparent">
                <div className="bg-white dark:bg-zinc-950 rounded-[23px] p-6 sm:p-8">
                  <div className="grid sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Name *</label>
                      <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none focus:ring-2 focus:ring-violet-500/30" />
                    </div>
                    <div>
                      <label className="text-sm font-medium mb-1.5 block">Phone *</label>
                      <input required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="01XXXXXXXXX" className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none focus:ring-2 focus:ring-violet-500/30" />
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <label className="text-sm font-medium mb-1.5 block">Email</label>
                    <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none focus:ring-2 focus:ring-violet-500/30" />
                  </div>
                  
                  <div className="mb-4">
                    <label className="text-sm font-medium mb-1.5 block">Service</label>
                    <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none focus:ring-2 focus:ring-violet-500/30">
                      <option value="">Select service</option>
                      <option>Website Development</option>
                      <option>E-commerce</option>
                      <option>Mobile App</option>
                      <option>AI Automation</option>
                      <option>School Management</option>
                      <option>Other</option>
                    </select>
                  </div>
                  
                  <div className="mb-6">
                    <label className="text-sm font-medium mb-1.5 block">Message</label>
                    <textarea rows={4} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder="Tell us about your project..." className="w-full px-3.5 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 outline-none focus:ring-2 focus:ring-violet-500/30 resize-none" />
                  </div>
                  
                  <button disabled={loading} className="w-full py-3 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium hover:opacity-90 disabled:opacity-50 transition">
                    {loading ? "Sending..." : "Send Message"}
                  </button>
                  
                  <p className="text-xs text-center text-zinc-500 mt-3">Or WhatsApp directly: <a href="https://wa.me/8801791453443" className="text-violet-600 hover:underline">01791453443</a></p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}