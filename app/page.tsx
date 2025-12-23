"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FooterComponent from "./components/Footer";
import WebSiteInfoComponent from "./components/WebSiteInfoComponent";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Rosario de hoy/por día", href: "#rosario-de-hoy" },
];

const heroMisterios = [
  {
    title: "Misterios gozosos",
    subtitle: "(lunes y sábado)",
    href: "/misteriosgozosos",
  },
  {
    title: "Misterios dolorosos",
    subtitle: "(martes y viernes)",
    href: "/misteriosdolorosos",
  },
  {
    title: "Misterios gloriosos",
    subtitle: "(miércoles y domingo)",
    href: "/misteriosgloriosos",
  },
  {
    title: "Misterios luminosos",
    subtitle: "(jueves)",
    href: "/misteriosluminosos",
  },
];

const pasos: string[] = [];

const highlightByDay: Record<string, string> = {
  domingo: "Misterios gloriosos",
  lunes: "Misterios gozosos",
  martes: "Misterios dolorosos",
  miércoles: "Misterios gloriosos",
  jueves: "Misterios luminosos",
  viernes: "Misterios dolorosos",
  sábado: "Misterios gozosos",
};

const getCurrentDayName = () => {
  const dayNames = [
    "domingo",
    "lunes",
    "martes",
    "miércoles",
    "jueves",
    "viernes",
    "sábado",
  ];

  return dayNames[new Date().getDay()];
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [highlightedMisterio, setHighlightedMisterio] = useState<
    string | null
  >(null);

  const applyDayHighlight = () => {
    const currentDayName = getCurrentDayName();
    setHighlightedMisterio(highlightByDay[currentDayName] ?? null);
  };

  const handleNavLinkClick = (href: string) => {
    if (href === "#rosario-de-hoy") {
      applyDayHighlight();
    }
    closeMenu();
  };

  useEffect(() => {
    applyDayHighlight();
  }, []);

  const toggleMenu = () => setMenuOpen((prev) => !prev);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-50 via-blue-50 to-white text-slate-900">
      <main
        id="inicio"
        className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-8 sm:gap-16 sm:px-6 sm:py-10 lg:px-12"
      >
        <header className="sticky top-3 z-20 px-1 sm:px-2 sm:top-4">
          <div className="flex items-center justify-between rounded-full border border-sky-100/60 bg-white/90 px-4 py-2 backdrop-blur-sm shadow-lg shadow-sky-100 sm:px-5 sm:py-2.5">
            <button
              type="button"
              onClick={toggleMenu}
              className="text-sky-800 sm:hidden"
              aria-label="Abrir menú"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 5.25h16.5M3.75 12h16.5M3.75 18.75h16.5"
                />
              </svg>
            </button>
            <nav className="hidden w-full justify-center sm:flex">
              <ul className="flex flex-wrap items-center justify-center gap-5 text-base font-semibold text-sky-700 sm:text-lg">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => handleNavLinkClick(link.href)}
                      className="rounded-full px-4 py-2 transition hover:bg-sky-100 hover:text-slate-900"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {menuOpen && (
            <nav className="mt-2 rounded-3xl border border-sky-100/60 bg-white/95 px-4 py-3 shadow-lg shadow-sky-100 sm:hidden">
              <ul className="flex flex-col gap-2 text-base font-semibold text-sky-700">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={() => handleNavLinkClick(link.href)}
                      className="block rounded-2xl px-4 py-2 transition hover:bg-sky-100 hover:text-slate-900"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </header>

        <section
          id="rosario-de-hoy"
          className="scroll-mt-28 grid gap-8 lg:grid-cols-[1.1fr,0.9fr] lg:items-center lg:justify-items-center"
        >
          <div className="space-y-6 text-center">
            <p className="text-2xl font-extrabold uppercase tracking-[0.32em] text-transparent sm:text-3xl bg-gradient-to-r from-sky-700 to-slate-900 bg-clip-text">
              Santo Rosario
            </p>
            <h1 className="text-base font-semibold tracking-[0.28em] text-sky-700 sm:text-lg">
              un encuentro con María
            </h1>
          </div>
          <div className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/80 p-4 shadow-2xl shadow-sky-100">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-center">
              <div className="grid w-full max-w-xs gap-3 sm:w-60">
                {heroMisterios.map((misterio) => (
                  <Link
                    key={misterio.title}
                    href={misterio.href}
                    className={`inline-flex flex-col items-center justify-center rounded-3xl border px-4 py-3 text-base font-semibold transition hover:border-sky-400 hover:bg-sky-50 hover:text-sky-900 ${
                      highlightedMisterio === misterio.title
                        ? "border-sky-500 bg-sky-50 text-sky-900 shadow-lg shadow-sky-100"
                        : "border-sky-200 text-sky-800"
                    }`}
                    aria-current={
                      highlightedMisterio === misterio.title
                        ? "page"
                        : undefined
                    }
                  >
                    <span className="text-lg">{misterio.title}</span>
                    <span className="text-sm font-medium text-slate-500">
                      {misterio.subtitle}
                    </span>
                  </Link>
                ))}
              </div>
              <div className="rounded-[30px] bg-gradient-to-b from-white via-sky-50 to-white p-4 sm:p-6">
                <Image
                  src="/ave-maria.png"
                  alt="Ilustración de la Virgen María rezando a la luz dorada"
                  width={520}
                  height={520}
                  className="h-auto w-full max-w-sm rounded-2xl object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        <div className="w-full lg:mx-auto lg:max-w-5xl">
          <WebSiteInfoComponent />
        </div>
        <div className="w-full lg:mx-auto lg:max-w-5xl">
          <FooterComponent />
        </div>
      </main>
    </div>
  );
}
