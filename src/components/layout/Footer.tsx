import { company } from "@/data/company";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-3 text-center">
          <h3 className="text-xl font-bold text-white">{company.name}</h3>
          <p className="text-sm text-white/65">
            Film • Television • Photography • Media Production
          </p>
          <p className="text-sm text-white/50">Polokwane | Johannesburg</p>
          <a
            href={`tel:${company.phone.replace(/\s/g, "")}`}
            className="text-sm text-white/70 transition hover:text-white"
          >
            {company.phone}
          </a>
          <a
            href={`mailto:${company.email}`}
            className="text-sm text-white/70 transition hover:text-white"
          >
            {company.email}
          </a>
        </div>

        <p className="mt-8 text-center text-sm text-white/45">
          © {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
