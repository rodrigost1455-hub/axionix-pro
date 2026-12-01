import {
  ArrowRight, Zap, Leaf, ShieldCheck, BarChart3, Home, Store, Factory, Wrench, Sun, Hammer,
  ClipboardList, PencilRuler, Eye, Target, Heart, HardHat, MapPin, MessageCircle, Mail, Instagram, Play,
} from "lucide-react";
import { EnergyNav } from "@/components/energy/EnergyNav";
import { QuoteForm } from "@/components/energy/QuoteForm";
import { SolarScene } from "@/components/energy/SolarScene";
import { Logo } from "@/components/energy/Logo";

const TRUST = [
  { icon: Zap, title: "Ahorro", sub: "en tu consumo" },
  { icon: Leaf, title: "Energía", sub: "limpia y renovable" },
  { icon: ShieldCheck, title: "Mayor", sub: "independencia energética" },
  { icon: BarChart3, title: "Solución confiable", sub: "y a tu medida" },
];

const SOLUTIONS = [
  { variant: "home" as const, icon: Home, title: "Hogar", desc: "Reduce tu consumo eléctrico y disfruta de energía limpia todos los días." },
  { variant: "business" as const, icon: Store, title: "Negocio", desc: "Optimiza tus costos operativos y mejora la sostenibilidad de tu empresa." },
  { variant: "industry" as const, icon: Factory, title: "Industria", desc: "Soluciones solares de mayor capacidad para operaciones de alto consumo." },
];

const SERVICES = [
  { icon: Sun, title: "Instalación", desc: "Diseñamos e instalamos tu sistema de paneles solares con equipo certificado y acabados limpios." },
  { icon: Wrench, title: "Reparación", desc: "Diagnosticamos y corregimos fallas en inversores, cableado, estructuras y paneles de cualquier sistema." },
  { icon: Hammer, title: "Mantenimiento", desc: "Limpieza, revisión y monitoreo periódico para que tu sistema rinda como el primer día." },
];

const STEPS = [
  { icon: ClipboardList, title: "Asesoría", desc: "Revisamos tu recibo de luz y tus necesidades para definir el sistema ideal." },
  { icon: PencilRuler, title: "Diseño y cotización", desc: "Proyecto a la medida con propuesta clara, sin letras chiquitas." },
  { icon: HardHat, title: "Instalación", desc: "Instalamos con seguridad y orden, cuidando tu propiedad en cada paso." },
  { icon: Eye, title: "Monitoreo y soporte", desc: "Seguimos contigo: mantenimiento, revisión y atención cuando la necesites." },
];

const BENEFITS = [
  { icon: Zap, title: "Ahorro real", desc: "Disminuye tu pago de luz generando tu propia energía." },
  { icon: Leaf, title: "Energía limpia", desc: "Reduce tu huella de carbono con energía del sol." },
  { icon: BarChart3, title: "Mayor valor", desc: "Una propiedad con paneles solares es una propiedad más valiosa." },
  { icon: ShieldCheck, title: "Asesoría experta", desc: "Ingenieros que te explican cada decisión, sin tecnicismos." },
];

const VALUES = [
  { icon: ShieldCheck, title: "Ingeniería honesta", desc: "Te recomendamos lo que realmente necesitas, ni más ni menos." },
  { icon: MapPin, title: "Cercanía local", desc: "Somos de aquí. Conocemos el clima, la región y a nuestra gente." },
  { icon: Heart, title: "Calidad que perdura", desc: "Hacemos cada instalación pensando en décadas, no en meses." },
];

const eyebrow = "text-xs font-semibold uppercase tracking-[0.25em] text-energy-lime";

export default function EnergyPage() {
  return (
    <main className="relative overflow-x-hidden pb-28 md:pb-0">
      <EnergyNav />

      {/* HERO */}
      <section id="inicio" className="relative isolate overflow-hidden pt-[68px]">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 top-20 h-[520px] w-[520px] rounded-full bg-energy-lime/10 blur-[130px]" />
          <div className="absolute bottom-0 left-0 h-48 w-full bg-gradient-to-t from-energy-bg to-transparent" />
        </div>
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-12 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:pb-24 lg:pt-20">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-energy-lime/30 bg-energy-lime/5 px-4 py-1.5 text-sm text-slate-200">
              <Leaf className="h-4 w-4 text-energy-lime" /> Energía Solar
            </span>
            <h1 className="mt-6 text-[40px] font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-[58px]">
              Energía solar inteligente para tu hogar o <span className="text-energy-lime">negocio</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
              Instalamos, reparamos y damos mantenimiento a sistemas de paneles solares para que ahorres en tu recibo de luz,
              aumentes el valor de tu propiedad y operes con energía limpia.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contacto" className="inline-flex items-center gap-2 rounded-2xl bg-energy-lime px-7 py-3.5 text-sm font-bold text-energy-bg shadow-[0_0_32px_rgba(99,255,53,0.35)] transition hover:brightness-110">
                Cotizar proyecto <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#soluciones" className="inline-flex items-center gap-2 rounded-2xl border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-energy-lime/60 hover:text-energy-lime">
                <Play className="h-4 w-4" /> Ver soluciones
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-10 rounded-[40px] bg-energy-lime/10 blur-3xl" />
            <SolarScene variant="home" className="aspect-[4/3] w-full rounded-[28px] border border-white/10 shadow-2xl lg:aspect-[16/11]" />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-5 pb-6 md:px-8">
          <ul className="grid grid-cols-2 gap-y-6 rounded-3xl border border-white/10 bg-energy-surface/70 p-6 backdrop-blur md:grid-cols-4 md:divide-x md:divide-white/10">
            {TRUST.map(({ icon: Icon, title, sub }) => (
              <li key={title} className="flex items-center gap-3 md:justify-center md:px-4">
                <Icon className="h-8 w-8 shrink-0 text-energy-lime" strokeWidth={1.6} />
                <p className="text-sm leading-tight"><span className="block font-bold text-white">{title}</span><span className="text-slate-300">{sub}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SOLUCIONES */}
      <section id="soluciones" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className={eyebrow}>Nuestras soluciones</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight md:text-5xl">
            Sistemas de energía solar para cada <span className="text-energy-lime">necesidad</span>
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {SOLUTIONS.map(({ variant, icon: Icon, title, desc }) => (
              <article key={title} className="group overflow-hidden rounded-3xl border border-white/10 bg-energy-surface transition hover:-translate-y-1 hover:border-energy-lime/40">
                <SolarScene variant={variant} className="aspect-[16/10] w-full transition duration-500 group-hover:scale-[1.03]" />
                <div className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-energy-lime/10 ring-1 ring-energy-lime/30"><Icon className="h-5 w-5 text-energy-lime" /></span>
                    <h3 className="text-xl font-bold">{title}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-3xl border border-white/10 bg-gradient-to-b from-energy-surface to-energy-bg p-7">
                <Icon className="h-9 w-9 text-energy-lime" strokeWidth={1.5} />
                <h3 className="mt-5 text-xl font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESO */}
      <section id="proceso" className="scroll-mt-20 border-y border-white/5 bg-energy-surface/40 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <p className={eyebrow}>Proceso</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">Así trabajamos, <span className="text-energy-lime">paso a paso</span></h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <li key={title} className="relative rounded-3xl border border-white/10 bg-energy-bg/60 p-6">
                <span className="absolute right-5 top-4 text-5xl font-black text-white/5">{i + 1}</span>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-energy-lime/10 ring-1 ring-energy-lime/30"><Icon className="h-6 w-6 text-energy-lime" /></span>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <p className={eyebrow}>Beneficios</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">Invierte hoy, <span className="text-energy-lime">ahorra todos los meses</span></h2>
            <p className="mt-5 max-w-lg text-slate-300">
              Un sistema solar bien diseñado trabaja para ti cada día: baja tu recibo, protege tu economía de los aumentos y
              hace de tu propiedad un lugar más eficiente.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-energy-surface p-5">
                <Icon className="h-7 w-7 text-energy-lime" strokeWidth={1.6} />
                <h3 className="mt-4 font-bold">{title}</h3>
                <p className="mt-1 text-sm text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NOSOTROS + MISIÓN / VISIÓN */}
      <section id="nosotros" className="scroll-mt-20 border-y border-white/5 bg-energy-surface/40 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className={eyebrow}>Quiénes somos</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">
                Tres ingenieros duranguenses con una misma <span className="text-energy-lime">pasión por el sol</span>
              </h2>
              <div className="mt-6 space-y-4 leading-relaxed text-slate-300">
                <p>
                  Axionix Energy nació en Durango, de la mano de tres ingenieros que crecimos aquí y compartimos una convicción:
                  la energía limpia tiene que ser accesible, confiable y estar bien hecha.
                </p>
                <p>
                  Nos apasionan las energías renovables y lo llevamos a la práctica. Unimos formación técnica y trato cercano para
                  diseñar, instalar, reparar y mantener sistemas solares que de verdad funcionan, desde una casa hasta una nave industrial.
                </p>
                <p>
                  Cuando trabajas con nosotros hablas directamente con los ingenieros que van a resolver tu proyecto. Sin intermediarios,
                  sin promesas infladas.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              {[["3", "ingenieros fundadores"], ["100%", "duranguenses"], ["3", "servicios: instalación, reparación y mantenimiento"]].map(([n, l]) => (
                <div key={l} className="flex flex-col justify-between rounded-2xl border border-white/10 bg-energy-bg/60 p-5">
                  <p className="text-4xl font-black text-energy-lime">{n}</p>
                  <p className="mt-2 text-xs leading-snug text-slate-300">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl border border-energy-lime/25 bg-gradient-to-br from-energy-lime/10 to-transparent p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-energy-lime text-energy-bg"><Target className="h-6 w-6" /></span>
              <h3 className="mt-5 text-2xl font-extrabold">Misión</h3>
              <p className="mt-3 leading-relaxed text-slate-200">
                Diseñar, instalar y mantener sistemas de energía solar de alta calidad que reduzcan el gasto energético de hogares y
                empresas en Durango y la región, con ingeniería honesta, servicio cercano y soluciones a la medida de cada cliente.
              </p>
            </article>
            <article className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-transparent p-8">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-energy-bg"><Eye className="h-6 w-6" /></span>
              <h3 className="mt-5 text-2xl font-extrabold">Visión</h3>
              <p className="mt-3 leading-relaxed text-slate-200">
                Ser la empresa de energía solar de referencia en Durango y el norte de México, reconocida por su ingeniería, su
                confiabilidad y su compromiso con un futuro energético limpio, impulsando la transición a las energías renovables desde nuestra tierra.
              </p>
            </article>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {VALUES.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-white/10 bg-energy-bg/60 p-5">
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-energy-lime" />
                <div><h4 className="font-bold">{title}</h4><p className="mt-1 text-sm text-slate-300">{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="scroll-mt-20 px-5 py-20 md:px-8 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className={eyebrow}>Contacto</p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">Solicita tu <span className="text-energy-lime">asesoría</span></h2>
            <p className="mt-5 max-w-md text-slate-300">
              Cuéntanos qué necesitas y te respondemos con una propuesta clara. Si ya tienes un sistema y presenta fallas,
              también te ayudamos.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { icon: MessageCircle, label: "Rodrigo — WhatsApp", href: "https://wa.me/526182225975" },
                { icon: MessageCircle, label: "Diego — WhatsApp", href: "https://wa.me/526182562935" },
                { icon: Mail, label: "rodrigost1455@gmail.com", href: "mailto:rodrigost1455@gmail.com" },
                { icon: Instagram, label: "@axionix_co", href: "https://www.instagram.com/axionix_co" },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-white/10 bg-energy-surface px-4 py-3 text-sm transition hover:border-energy-lime/40">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-energy-lime/10"><Icon className="h-4 w-4 text-energy-lime" /></span>
                  {label}
                </a>
              ))}
              <p className="flex items-center gap-2 pt-2 text-sm text-slate-400"><MapPin className="h-4 w-4 text-energy-lime" /> Durango, México</p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-energy-surface p-6 md:p-8">
            <QuoteForm />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/5 px-5 py-10 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <Logo />
          <p className="text-sm text-slate-500">© 2026 Axionix Energy. Una división de <a href="/" className="text-slate-300 hover:text-energy-lime">Axionix</a>.</p>
        </div>
      </footer>
    </main>
  );
}
