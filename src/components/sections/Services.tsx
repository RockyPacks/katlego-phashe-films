import { SectionHeader } from "@/components/ui/SectionHeader";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="services" className="bg-white/[0.03] px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Services"
          title="Premium production services."
          description="High-end videography, photography and media production solutions delivered with professionalism at every level."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-2xl border border-white/10 bg-black/30 p-6 text-center text-sm font-semibold transition hover:-translate-y-1 hover:border-[#CBD5E1] hover:text-[#CBD5E1]"
            >
              {service}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}