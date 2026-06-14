"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Values", href: "#values" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b border-slate-700/40 bg-black/75 backdrop-blur-xl ${
        isOpen ? "pb-3" : ""
      }`}
    >
      <nav className="mx-auto max-w-7xl px-6 py-3">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className="flex items-center"
            onClick={() => setIsOpen(false)}
          >
            <Image
              src="/images/logo/logo.png"
              alt="Katlego Phashe Films logo"
              width={140}
              height={50}
              priority
              className="h-auto w-32 object-contain md:w-40"
            />
          </a>

          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-300 transition hover:text-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href="https://wa.me/27722106168"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-slate-500/50 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:border-slate-100 hover:bg-slate-100 hover:text-black md:inline-flex"
          >
            WhatsApp
          </a>

          <button
            type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-100 transition hover:bg-white/[0.08] md:hidden"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isOpen && (
          <div className="mt-4 rounded-3xl border border-white/10 bg-black/95 p-3 shadow-2xl md:hidden">
            <div className="flex flex-col">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-200 transition hover:bg-white/[0.06] hover:text-white"
                >
                  {link.label}
                </a>
              ))}

              <a
                href="https://wa.me/27722106168"
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-2xl bg-slate-100 px-4 py-3 text-center text-sm font-semibold text-black"
              >
                WhatsApp
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
