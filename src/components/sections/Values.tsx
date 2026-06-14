import { SectionHeader } from "@/components/ui/SectionHeader";

const differentiators = [
  {
    title: "9+ Years Experience",
    description:
      "Backed by years of hands-on production experience across film, television, photography and branded content.",
  },
  {
    title: "End-to-End Production",
    description:
      "From concept development to filming, editing and final delivery, every stage is handled with clarity and control.",
  },
  {
    title: "Professional Team",
    description:
      "A focused creative team committed to professionalism, reliability and high production standards on every brief.",
  },
  {
    title: "Creative Excellence",
    description:
      "A strong visual approach built to make stories feel cinematic, memorable and aligned with your brand goals.",
  },
];

export function Values() {
  return (
    <section id="values" className="bg-slate-100/80 px-6 py-24 dark:bg-white/[0.03]">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Why Choose Us"
          title="Why choose Katlego Phashe Films."
          description="A production partner built for strong execution, creative clarity and dependable delivery from start to finish."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {differentiators.map((item) => (
            <article
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-white p-8 transition hover:border-slate-400 dark:border-white/10 dark:bg-black/30 dark:hover:border-[#CBD5E1]/50"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-700 dark:text-[#CBD5E1]">
                {item.title}
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-white/65">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
