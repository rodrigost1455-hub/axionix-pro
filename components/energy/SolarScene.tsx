// Ilustraciones SVG autocontenidas (sin imágenes externas) para Axionix Energy.
type Pt = [number, number];
type Quad = [Pt, Pt, Pt, Pt]; // TL, TR, BR, BL

const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const pts = (p: Pt[]) => p.map((x) => x.join(",")).join(" ");

function Panels({ q, cols, rows }: { q: Quad; cols: number; rows: number }) {
  const [tl, tr, br, bl] = q;
  const lines: JSX.Element[] = [];
  for (let i = 1; i < cols; i++) {
    const a = lerp(tl, tr, i / cols);
    const b = lerp(bl, br, i / cols);
    lines.push(<line key={`c${i}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />);
  }
  for (let j = 1; j < rows; j++) {
    const a = lerp(tl, bl, j / rows);
    const b = lerp(tr, br, j / rows);
    lines.push(<line key={`r${j}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />);
  }
  return (
    <g>
      <polygon points={pts(q)} fill="url(#panel)" stroke="#9db7e8" strokeWidth="1.4" />
      <g stroke="#9db7e8" strokeOpacity="0.55" strokeWidth="0.8">{lines}</g>
      <polygon points={pts([tl, lerp(tl, tr, 0.55), lerp(bl, br, 0.35), bl])} fill="url(#shine)" />
    </g>
  );
}

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-3" y="-6" width="6" height="30" fill="#0a1a10" />
      <ellipse cx="0" cy="-28" rx="34" ry="42" fill="#0d2a16" />
      <ellipse cx="-16" cy="-12" rx="24" ry="28" fill="#0f3320" />
      <ellipse cx="18" cy="-14" rx="22" ry="26" fill="#0b2614" />
    </g>
  );
}

function Window({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="url(#glow)" />
      <rect x={x} y={y} width={w} height={h} fill="none" stroke="#1a1f1c" strokeWidth="3" />
      <line x1={x + w / 2} y1={y} x2={x + w / 2} y2={y + h} stroke="#1a1f1c" strokeWidth="2.5" />
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#081633" />
        <stop offset="0.45" stopColor="#2c3a63" />
        <stop offset="0.75" stopColor="#c2704a" />
        <stop offset="1" stopColor="#f3b25e" />
      </linearGradient>
      <linearGradient id="panel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#2a56b8" />
        <stop offset="1" stopColor="#0a1c4f" />
      </linearGradient>
      <linearGradient id="shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#ffffff" stopOpacity="0.28" />
        <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#ffd37a" />
        <stop offset="1" stopColor="#f59a2c" />
      </linearGradient>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d8d4ca" />
        <stop offset="1" stopColor="#8f8b82" />
      </linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0b2414" />
        <stop offset="1" stopColor="#04120a" />
      </linearGradient>
      <radialGradient id="sun" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#ffe3a0" stopOpacity="0.95" />
        <stop offset="1" stopColor="#ffb85a" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Backdrop({ sunX = 120 }: { sunX?: number }) {
  return (
    <>
      <Defs />
      <rect width="800" height="500" fill="url(#sky)" />
      <circle cx={sunX} cy="360" r="190" fill="url(#sun)" />
      <rect y="430" width="800" height="70" fill="url(#ground)" />
    </>
  );
}

function Home() {
  return (
    <>
      <Backdrop />
      <Tree x={40} y={420} s={1.3} />
      <Tree x={770} y={420} s={1.2} />
      <polygon points="80,312 730,188 730,176 80,300" fill="#10161a" />
      <polygon points="230,150 700,96 730,176 80,300" fill="#1c2420" />
      <Panels q={[[262, 164], [684, 116], [706, 168], [134, 276]]} cols={10} rows={3} />
      <polygon points="100,300 720,182 720,430 100,430" fill="url(#wall)" />
      <polygon points="80,300 730,176 730,190 80,314" fill="#10161a" />
      <Window x={150} y={338} w={150} h={82} />
      <Window x={320} y={332} w={150} h={88} />
      <Window x={490} y={326} w={150} h={94} />
      <rect x="110" y="425" width="580" height="8" fill="#0a1a10" />
      <Tree x={720} y={430} s={0.8} />
    </>
  );
}

function Business() {
  return (
    <>
      <Backdrop sunX={640} />
      <Tree x={760} y={420} s={1} />
      <polygon points="60,280 740,200 740,236 60,320" fill="#141a22" />
      <Panels q={[[90, 262], [700, 190], [710, 222], [100, 296]]} cols={12} rows={2} />
      <polygon points="80,320 730,236 730,430 80,430" fill="#222a33" />
      <Window x={120} y={346} w={120} h={74} />
      <Window x={260} y={338} w={120} h={82} />
      <Window x={400} y={330} w={120} h={90} />
      <rect x="560" y="318" width="130" height="104" fill="#10161c" />
      <rect x="574" y="332" width="102" height="14" rx="3" fill="#63ff35" fillOpacity="0.9" />
      <rect x="60" y="425" width="700" height="8" fill="#0a1a10" />
    </>
  );
}

function Industry() {
  return (
    <>
      <Backdrop sunX={400} />
      <polygon points="30,250 770,190 770,430 30,430" fill="#6f7c84" />
      <polygon points="30,250 770,190 770,214 30,274" fill="#2d363c" />
      <Panels q={[[50, 236], [750, 182], [752, 216], [52, 276]]} cols={16} rows={2} />
      <Panels q={[[50, 284], [750, 222], [752, 252], [52, 306]]} cols={16} rows={2} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <rect key={i} x={80 + i * 118} y="340" width="86" height="84" fill="#3a444a" stroke="#222b30" strokeWidth="3" />
      ))}
      <rect x="30" y="425" width="740" height="8" fill="#0a1a10" />
    </>
  );
}

function Worker() {
  return (
    <>
      <Defs />
      <rect width="800" height="500" fill="#5fa3e6" />
      <rect width="800" height="150" fill="#8cc4f2" />
      <Panels q={[[0, 190], [800, 120], [800, 500], [0, 500]]} cols={12} rows={5} />
      <g transform="translate(470 250)">
        <ellipse cx="20" cy="150" rx="110" ry="14" fill="#000" opacity="0.25" />
        <path d="M-60 140 L-20 70 L50 60 L90 120 L70 150 Z" fill="#0f2740" />
        <path d="M-30 90 L40 40 L100 80 L50 140 Z" fill="#d6f23a" />
        <path d="M30 56 L58 20 L100 40 L80 86 Z" fill="#b6d11c" />
        <circle cx="52" cy="14" r="22" fill="#e0a77d" />
        <path d="M28 10 Q52 -30 78 8 L82 16 L24 16 Z" fill="#f6c91c" />
        <rect x="20" y="12" width="66" height="7" rx="3" fill="#e3b013" />
      </g>
    </>
  );
}

export type SceneVariant = "home" | "business" | "industry" | "worker";

export function SolarScene({ variant, className }: { variant: SceneVariant; className?: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role="img"
      aria-label={
        variant === "home"
          ? "Casa con paneles solares al atardecer"
          : variant === "business"
          ? "Negocio con paneles solares en el techo"
          : variant === "industry"
          ? "Nave industrial con paneles solares"
          : "Técnico dando mantenimiento a paneles solares"
      }
    >
      {variant === "home" && <Home />}
      {variant === "business" && <Business />}
      {variant === "industry" && <Industry />}
      {variant === "worker" && <Worker />}
    </svg>
  );
}
