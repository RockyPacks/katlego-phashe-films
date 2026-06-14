import { SectionHeader } from "@/components/ui/SectionHeader";
import { company } from "@/data/company";

export function Contact() {
  const whatsappNumber = `27${company.phone.replace(/\s/g, "").slice(1)}`;
  const whatsappMessage = encodeURIComponent(
    "Hello Katlego Phashe Films, I would like to request a quote."
  );

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Contact"
          title="Let’s create something memorable."
          description="Get in touch for film production, videography, photography, corporate content, documentaries, music videos and media services."
        />

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">Contact Details</h3>

            <div className="mt-6 space-y-4 text-sm leading-7 text-slate-600 dark:text-white/65">
              <p>
                <span className="text-slate-950 dark:text-white">Phone:</span> {company.phone}
              </p>
              <p>
                <span className="text-slate-950 dark:text-white">Email:</span> {company.email}
              </p>
              <p>
                <span className="text-slate-950 dark:text-white">Instagram:</span>{" "}
                {company.instagram}
              </p>

              {company.addresses.map((address) => (
                <p key={address}>
                  <span className="text-slate-950 dark:text-white">Address:</span> {address}
                </p>
              ))}
            </div>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#CBD5E1] px-6 py-3 text-sm font-bold text-black transition hover:bg-white"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8 dark:border-white/10 dark:bg-white/[0.03]">
            <h3 className="text-2xl font-bold text-slate-950 dark:text-white">Need a Quote?</h3>

            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-white/65">
              Tell us about your project directly on WhatsApp and we’ll get back
              to you as soon as possible.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex w-full justify-center rounded-full bg-slate-100 px-6 py-3 text-sm font-bold text-black transition hover:bg-slate-300"
            >
              Continue on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
