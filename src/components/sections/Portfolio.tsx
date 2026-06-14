import Image from "next/image";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { portfolio } from "@/data/portfolio";

export function Portfolio() {
  return (
    <section id="portfolio" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Portfolio"
          title="Selected work and productions."
          description="A showcase of television productions, campaigns, documentaries, photography and media projects."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.map((project) => (
            <article
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:border-slate-400/70 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-slate-400/50"
            >
              <div className="flex h-56 items-center justify-center bg-slate-100 p-10 dark:bg-slate-950">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={220}
                  height={120}
                  className="max-h-28 w-auto object-contain opacity-90 transition group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-300">
                  {project.category}
                </p>

                <h3 className="mt-3 text-xl font-bold text-slate-950 dark:text-white">{project.title}</h3>

                <p className="mt-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  {project.role}
                </p>

                <p className="mt-4 text-sm leading-6 text-slate-600 dark:text-white/60">
                  {project.description}
                </p>

                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex text-sm font-semibold text-slate-700 transition hover:text-black dark:text-slate-300 dark:hover:text-white"
                  >
                    View Project →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
