"use client";

import { useState } from "react";
import { useLanguage } from "./LanguageProvider";

const TLDs = [".com", ".bd", ".com.bd", ".net.bd", ".org.bd", ".edu.bd"];

export default function DomainSearch() {
  const { t, lang } = useLanguage();
  const [domain, setDomain] = useState("");
  const [tld, setTld] = useState(".com");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Array<{domain: string, available: boolean}>>([]);

  const search = async () => {
    if (!domain.trim()) return;
    setLoading(true);
    setResults([]);
    
    try {
      const checks = TLDs.map(async (ext) => {
        const full = domain.toLowerCase().replace(/\.[a-z.]+$/, "") + ext;
        const res = await fetch(`/api/domain/check?domain=${encodeURIComponent(full)}`);
        const data = await res.json();
        return { domain: full, available: data.available };
      });
      
      const res = await Promise.all(checks);
      setResults(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-xl sm:text-2xl font-semibold mb-1.5">{t("domain.title")}</h3>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">Instantly check .bd and global domains</p>
      </div>
      
      <div className="bg-white dark:bg-zinc-900 rounded-[20px] border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-zinc-900/5 p-1.5">
        <div className="flex flex-col sm:flex-row gap-1.5">
          <div className="flex-1 flex items-center bg-zinc-50 dark:bg-zinc-950 rounded-xl px-4">
            <svg width="18" height="18" className="text-zinc-400 mr-2.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="8" cy="8" r="7"/><path d="M13 13l4 4"/></svg>
            <input
              value={domain}
              onChange={(e) => setDomain(e.target.value.replace(/[^a-zA-Z0-9-]/g, ""))}
              onKeyDown={(e) => e.key === "Enter" && search()}
              placeholder={t("domain.placeholder")}
              className="w-full py-3.5 bg-transparent outline-none text-[15px]"
            />
            <select
              value={tld}
              onChange={(e) => setTld(e.target.value)}
              className="ml-2 py-1.5 px-2.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-sm font-medium outline-none"
            >
              {TLDs.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
          </div>
          <button
            onClick={search}
            disabled={loading || !domain}
            className="px-7 py-3.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium hover:opacity-90 disabled:opacity-50 transition text-[15px] shrink-0"
          >
            {loading ? "..." : t("domain.search")}
          </button>
        </div>
      </div>

      {results.length > 0 && (
        <div className="mt-5 grid sm:grid-cols-2 gap-2.5">
          {results.map((r) => (
            <div key={r.domain} className="flex items-center justify-between p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 backdrop-blur">
              <div className="font-mono text-[14px]">{r.domain}</div>
              <div className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                r.available 
                  ? "bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-400" 
                  : "bg-zinc-200 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
              }`}>
                {r.available ? t("domain.available") : t("domain.taken")}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}