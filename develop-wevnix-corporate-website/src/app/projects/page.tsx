export default function ProjectsPage() {
  const projects = [
    { title: "AIM Construction & Design", url: "https://aimconstructiondesign.com", desc: "Construction company website with project portfolio", tech: ["Next.js", "Tailwind"], year: "2024" },
    { title: "Madrasah Darul Huda", url: "https://madrasahdarulhuda.com", desc: "Islamic educational institution management system", tech: ["WordPress", "Custom PHP"], year: "2023" },
    { title: "AAUB Drone Club", url: "https://aaubdroneclub.com", desc: "University club portal with events and membership", tech: ["React", "Node.js"], year: "2024" },
    { title: "AAUB Debate Federation", url: "https://aaubdbf.com", desc: "Debate organization website with tournament tracking", tech: ["Next.js", "PostgreSQL"], year: "2023" },
  ];

  return (
    <div className="py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <h1 className="text-[36px] sm:text-[44px] font-bold tracking-[-0.02em] mb-4">Projects We've Built</h1>
          <p className="text-[17px] text-zinc-600 dark:text-zinc-400">Real websites and apps for Bangladeshi businesses, schools, and organizations.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <a key={p.url} href={p.url} target="_blank" rel="noopener" className="group block p-[1px] rounded-[24px] bg-gradient-to-b from-zinc-200 dark:from-zinc-800 to-transparent hover:from-violet-500/50 transition">
              <div className="bg-white dark:bg-zinc-950 rounded-[23px] p-8 h-full">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1 group-hover:text-violet-600 transition">{p.title}</h3>
                    <div className="text-sm text-zinc-500">{p.year} • {p.url.replace("https://", "")}</div>
                  </div>
                  <svg width="20" height="20" className="text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-white group-hover:translate-x-0.5 transition" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400 mb-4">{p.desc}</p>
                <div className="flex gap-2">
                  {p.tech.map(t => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-zinc-100 dark:bg-zinc-900 text-xs font-medium">{t}</span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-16 text-center p-10 rounded-[24px] border border-dashed border-zinc-300 dark:border-zinc-700">
          <h3 className="font-semibold text-lg mb-2">Your project could be next</h3>
          <p className="text-zinc-600 dark:text-zinc-400 mb-5">We've delivered 100+ projects since 2016</p>
          <a href="/contact" className="inline-flex px-5 py-2.5 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-medium">Start your project</a>
        </div>
      </div>
    </div>
  );
}