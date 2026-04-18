"use client";

import { useLanguage } from "./LanguageProvider";

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <button
      onClick={() => setLang(lang === "en" ? "bn" : "en")}
      className="w-9 h-9 grid place-items-center rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition text-[13px] font-medium"
      aria-label="Toggle language"
    >
      {lang === "en" ? "বাং" : "EN"}
    </button>
  );
}