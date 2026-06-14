import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { company } from "@/data/company";

const clientLogos = [
  { name: "QCTO", image: "/portfolio/qcto-logo.webp" },
  { name: "CATHSSETA", image: "/portfolio/cathsseta-logo.webp" },
  { name: "SERVICES SETA", image: "/portfolio/service-seta-logo.jpg" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#1e293b,transparent_55%)]" />
      <div className="absolute inset-x-0 top-24 h-64 bg-[radial-gradient(circle_at_center,rgba(148,163,184,0.18),transparent_68%)] blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/70 to-black" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center text-center">
        <div className="mb-10 w-full max-w-5xl rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-8 shadow-[0_30px_100px_rgba(15,23,42,0.45)] backdrop-blur-sm md:px-10 md:py-10">
          <Image
            src="/images/logo/logo.png"
            alt="Katlego Phashe Films logo"
            width={1600}
            height={600}
            priority
            className="mx-auto h-auto w-full max-w-3xl object-contain opacity-95"
          />
        </div>

        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.4em] text-slate-400">
          Film • Television • Photography
        </p>

        <h1 className="max-w-5xl text-4xl font-black uppercase leading-tight tracking-tight md:text-7xl">
          {company.name}
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300 md:text-2xl">
          Creating powerful visual stories that inspire, engage and leave a
          lasting impact.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Button href="#portfolio">View Portfolio</Button>
          <Button href="#contact" variant="secondary">
            Get A Quote
          </Button>
        </div>

        <div className="mt-12 w-full max-w-5xl rounded-[1.75rem] border border-white/10 bg-white/[0.03] px-6 py-6">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-400">
            Trusted by
          </p>

          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="flex h-24 items-center justify-center rounded-2xl border border-white/10 bg-black/30 px-6"
              >
                <Image
                  src={client.image}
                  alt={client.name}
                  width={180}
                  height={72}
                  className="max-h-12 w-auto object-contain opacity-85"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
