"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 flex items-center justify-center">
                <span className="text-white font-bold text-lg">W</span>
              </div>
              <div className="font-bold text-xl">Wevnix</div>
            </div>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            <div className="mt-4 flex items-center gap-3">
              <a href="tel:+8801791453443" className="text-sm hover:text-violet-600">01791453443</a>
              <span className="text-zinc-300">•</span>
              <a href="tel:+8801761007535" className="text-sm hover:text-violet-600">01761007535</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-zinc-500">{t("footer.services")}</h4>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link href="/services" className="hover:text-violet-600">Web Development</Link></li>
              <li><Link href="/services" className="hover:text-violet-600">Mobile Apps</Link></li>
              <li><Link href="/services" className="hover:text-violet-600">AI Automation</Link></li>
              <li><Link href="/services" className="hover:text-violet-600">E-commerce</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-zinc-500">{t("footer.solutions")}</h4>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li><Link href="/solutions" className="hover:text-violet-600">School Management</Link></li>
              <li><Link href="/solutions" className="hover:text-violet-600">College ERP</Link></li>
              <li><Link href="/solutions" className="hover:text-violet-600">Madrasa System</Link></li>
              <li><Link href="/solutions" className="hover:text-violet-600">Billing Software</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-zinc-500">{t("footer.contact")}</h4>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
              <li>Dhaka, Bangladesh</li>
              <li><a href="mailto:hello@wevnix.com" className="hover:text-violet-600">hello@wevnix.com</a></li>
              <li className="pt-2">
                <div className="flex gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400 text-xs font-medium">bKash</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-400 text-xs font-medium">Nagad</span>
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-400 text-xs font-medium">Rocket</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500">© {new Date().getFullYear()} Wevnix. All rights reserved. • 8+ years experience • 24/7 support</p>
          <div className="flex items-center gap-4 text-xs text-zinc-500">
            <Link href="/admin" className="hover:text-violet-600">Admin</Link>
            <span>•</span>
            <span>No hidden charges</span>
          </div>
        </div>
      </div>
    </footer>
  );
}