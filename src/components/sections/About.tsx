import { SectionHeader } from "@/components/ui/SectionHeader";

const highlights = [
  "Creative Concepts",
  "Content Development",
  "World-Class Execution",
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
              key={item}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-[#CBD5E1]/60"
            >
              <h3 className="text-xl font-bold text-[#CBD5E1]">{item}</h3>

              <p className="mt-4 text-sm leading-7 text-white/60">
                From planning to execution, the company helps clients
                communicate their products, services, messages and stories in a
                powerful and memorable way.
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}