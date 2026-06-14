import { SectionHeader } from "@/components/ui/SectionHeader";

const highlights = [
  {
    title: "Creative Concepts",
    description:
      "Ideas are shaped around the emotional core of each story, giving every production a clear creative direction from the start.",
  },
  {
    title: "Content Development",
    description:
      "Concepts are refined into structured visual content that aligns with campaign goals, audience needs and brand identity.",
  },
  {
    title: "World-Class Execution",
    description:
      "Production is handled with technical discipline, strong visual standards and a commitment to polished final delivery.",
  },
];

export function About() {
  return (
    <section id="about" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="About Us"
          title="Creative media production with purpose."
          description="Katlego Phashe Films is a 100% Black-owned creative media company founded in 2023 and backed by 9 years of industry experience."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-200 bg-slate-50 p-8 transition hover:border-slate-400 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-[#CBD5E1]/60"
            >
              <h3 className="text-xl font-bold text-slate-700 dark:text-[#CBD5E1]">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-white/60">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
