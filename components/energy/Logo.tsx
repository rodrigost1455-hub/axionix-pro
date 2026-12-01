export function LogoMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8dff4d" />
          <stop offset="1" stopColor="#1fbf3a" />
        </linearGradient>
      </defs>
      <path d="M32 4 L60 58 H46 L32 30 L18 58 H4 Z" fill="url(#lm)" />
      <path d="M6 50 C22 34 40 30 62 36 C42 36 26 42 14 58 Z" fill="#0c5a22" opacity="0.85" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark />
      <span className="leading-none">
        <span className="block text-[22px] font-extrabold tracking-wide text-white">AXIONIX</span>
        <span className="block text-[20px] font-extrabold tracking-wide text-energy-lime">ENERGY</span>
      </span>
    </span>
  );
}
