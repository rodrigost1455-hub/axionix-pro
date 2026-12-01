import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Axionix Energy — Paneles solares en Durango",
  description:
    "Instalación, reparación y mantenimiento de sistemas de paneles solares para hogares, negocios e industria. Ingeniería duranguense para ahorrar en tu recibo de luz.",
  openGraph: {
    title: "Axionix Energy — Energía solar inteligente",
    description: "Instalación, reparación y mantenimiento de paneles solares. Ahorra en tu recibo de luz con energía limpia.",
    siteName: "Axionix Energy",
    locale: "es_MX",
    type: "website",
  },
};

export default function EnergyLayout({ children }: { children: React.ReactNode }) {
  return <div className="bg-energy-bg text-slate-100">{children}</div>;
}
