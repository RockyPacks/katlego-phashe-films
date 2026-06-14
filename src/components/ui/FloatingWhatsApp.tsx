import { company } from "@/data/company";

function WhatsAppIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-5 w-5 fill-current"
    >
      <path d="M19.11 4.89A9.82 9.82 0 0 0 12.09 2C6.63 2 2.19 6.44 2.19 11.9c0 1.75.46 3.47 1.33 4.99L2 22l5.26-1.38a9.88 9.88 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.44 9.9-9.9a9.8 9.8 0 0 0-2.89-7.03Zm-7.1 15.26h-.01a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.27-4.39c0-4.54 3.69-8.23 8.24-8.23 2.2 0 4.26.86 5.81 2.41a8.15 8.15 0 0 1 2.41 5.82c0 4.54-3.69 8.24-8.21 8.24Zm4.52-6.17c-.25-.13-1.47-.73-1.7-.81-.23-.09-.4-.13-.57.13-.16.25-.65.8-.79.97-.15.17-.29.19-.54.06-.25-.13-1.04-.38-1.98-1.22-.73-.65-1.22-1.45-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.57-1.37-.78-1.88-.21-.5-.42-.43-.57-.44h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.13.17 1.76 2.69 4.26 3.77.59.26 1.06.41 1.42.52.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.12-.23-.19-.48-.32Z" />
    </svg>
  );
}

export function FloatingWhatsApp() {
  const whatsappNumber = `27${company.phone.replace(/\s/g, "").slice(1)}`;
  const message = encodeURIComponent(
    "Hello Katlego Phashe Films, I would like to request a quote."
  );

  return (
    <a
      href={`https://wa.me/${whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Katlego Phashe Films on WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center justify-center rounded-full border border-white/10 bg-[#1f9d55] p-3 text-white shadow-[0_18px_45px_rgba(0,0,0,0.35)] backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-[#188a49]"
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/12">
        <WhatsAppIcon />
      </span>
    </a>
  );
}
