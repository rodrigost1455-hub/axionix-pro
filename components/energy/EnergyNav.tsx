"use client";

import { useEffect, useState } from "react";
import { CalendarCheck, Menu, X, Home, LayoutGrid, Users, Phone } from "lucide-react";
import { Logo } from "./Logo";

const LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#soluciones", label: "Soluciones" },
  { href: "#proceso", label: "Proceso" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#contacto", label: "Contacto" },
];

const TABS = [
  { id: "inicio", label: "Inicio", icon: Home },
  { id: "soluciones", label: "Soluciones", icon: LayoutGrid },
  { id: "nosotros", label: "Nosotros", icon: Users },
  { id: "contacto", label: "Contacto", icon: Phone },
];

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return active;
}

export function EnergyNav() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(["inicio", "soluciones", "proceso", "beneficios", "nosotros", "contacto"]);

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-energy-bg/80 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 md:px-8">
          <a href="#inicio" aria-label="Axionix Energy — inicio">
            <Logo />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  active === l.href.slice(1)
                    ? "bg-energy-lime/15 text-energy-lime ring-1 ring-energy-lime/30"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#contacto"
              className="hidden items-center gap-2 rounded-xl bg-energy-lime px-5 py-2.5 text-sm font-bold text-energy-bg shadow-[0_0_28px_rgba(99,255,53,0.35)] transition hover:brightness-110 sm:inline-flex"
            >
              <CalendarCheck className="h-4 w-4" />
              Solicitar asesoría
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="rounded-lg p-2 text-white lg:hidden"
              aria-label={open ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={open}
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-white/5 bg-energy-bg/95 px-5 py-4 lg:hidden" aria-label="Móvil">
            <ul className="space-y-1">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Barra inferior móvil */}
      <nav
        className="fixed inset-x-3 bottom-3 z-50 flex items-center justify-around rounded-[28px] border border-white/10 bg-energy-surface/90 p-2 shadow-2xl backdrop-blur-xl md:hidden"
        aria-label="Navegación rápida"
      >
        {TABS.map(({ id, label, icon: Icon }) => {
          const on = active === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`flex min-w-[68px] flex-col items-center gap-1 rounded-2xl px-3 py-2 text-[11px] font-semibold transition ${
                on ? "bg-energy-lime/15 text-energy-lime ring-1 ring-energy-lime/30" : "text-slate-400"
              }`}
            >
              <Icon className="h-5 w-5" />
              {label}
            </a>
          );
        })}
      </nav>
    </>
  );
}
