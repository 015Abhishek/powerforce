import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Globe2,
  Headphones,
  ShieldCheck,
  Star,
  Zap,
} from "lucide-react";
import {
  brands,
  card,
  nav,
  processSteps,
  products,
  productDetails,
  productImages,
  services,
  serviceDetails,
  serviceImages,
  slugify,
} from "../components/site";

function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewH = window.innerHeight;
      const raw = (viewH * 0.65 - rect.top) / rect.height;
      setProgress(Math.max(0, Math.min(1, raw)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const icons = [
    /* Step 1: Assess — Detailed Power-Quality Audit & Load Analyzer */
    <svg key="assess" viewBox="0 0 80 80" className="h-24 w-24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="12" width="40" height="54" rx="5" fill="currentColor" fillOpacity="0.08" />
      <rect x="26" y="7" width="16" height="9" rx="2.5" fill="#ffffff" />
      <rect x="20" y="22" width="28" height="14" rx="2.5" fill="#ffffff" />
      <path d="M23 29h4l2.5-4.5 3.5 9 3-6 2 1.5h6" />
      <path d="M21 43l2.5 2.5L28 41M32 43h14" />
      <path d="M21 52l2.5 2.5L28 50M32 52h10" />
      <circle cx="56" cy="54" r="11" fill="#ffffff" />
      <circle cx="56" cy="54" r="7" fill="currentColor" fillOpacity="0.14" />
      <path d="m64 62 7 7" strokeWidth="2.5" />
    </svg>,
    /* Step 2: Design — Detailed UPS & Battery Architecture Blueprint */
    <svg key="design" viewBox="0 0 80 80" className="h-24 w-24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 14a4 4 0 0 1 4-4h38l14 14v42a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V14z" fill="currentColor" fillOpacity="0.08" />
      <path d="M54 10v14h14" />
      <rect x="20" y="28" width="16" height="26" rx="2.5" fill="#ffffff" />
      <path d="M24 34h8M24 39h8M26 46h4" />
      <rect x="44" y="32" width="16" height="22" rx="2.5" fill="#ffffff" />
      <path d="M48 38h8M48 44h8M48 49h8" />
      <path d="M36 41h8" strokeDasharray="2 2" />
      <path d="M20 60h40M20 58v4M60 58v4" strokeWidth="1.4" />
    </svg>,
    /* Step 3: Install — Detailed Commissioning, Switchgear & Load Testing */
    <svg key="install" viewBox="0 0 80 80" className="h-24 w-24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="14" y="14" width="36" height="48" rx="5" fill="currentColor" fillOpacity="0.08" />
      <rect x="21" y="21" width="22" height="12" rx="2" fill="#ffffff" />
      <path d="M25 27h6M35 27h4" />
      <circle cx="26" cy="43" r="3" fill="#ffffff" />
      <circle cx="38" cy="43" r="3" fill="#ffffff" />
      <path d="M22 53h20" />
      <path d="M50 38h10l6-6" />
      <circle cx="58" cy="52" r="11" fill="#ffffff" />
      <path d="M58 45v14M51 52h14M53 47l10 10M63 47 53 57" strokeWidth="1.6" />
      <circle cx="58" cy="52" r="4" fill="currentColor" fillOpacity="0.2" />
    </svg>,
    /* Step 4: Support — Detailed 24/7 Monitoring Shield & Engineer Care */
    <svg key="support" viewBox="0 0 80 80" className="h-24 w-24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M40 70s22-10 22-28V20L40 11 18 20v22c0 18 22 28 22 28z" fill="currentColor" fillOpacity="0.08" />
      <path d="M26 38v-3a14 14 0 0 1 28 0v3" />
      <rect x="22" y="36" width="6" height="11" rx="2.5" fill="#ffffff" />
      <rect x="52" y="36" width="6" height="11" rx="2.5" fill="#ffffff" />
      <path d="M55 47c0 5-5 7-11 7h-4" />
      <circle cx="38" cy="54" r="2.2" fill="currentColor" />
      <path d="M31 35h4l2-4 3 8 3-6 2 2h4" strokeWidth="1.6" />
    </svg>,
  ];

  return (
    <div ref={containerRef} className="relative mt-16">
      {/* Center Vertical Track (Desktop) */}
      <div className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-0.5 -translate-x-1/2 bg-slate-200 md:block" />
      {/* Scroll-Animated Fill Line (Desktop) */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 hidden w-0.5 -translate-x-1/2 bg-primary md:block"
        style={{ height: `${progress * 100}%` }}
      />
      {/* Bottom Dot on Center Line */}
      <div className="pointer-events-none absolute bottom-0 left-1/2 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-slate-300 md:block" />

      <div className="space-y-16">
        {processSteps.map((s, idx) => {
          const textOnRight = idx % 2 === 0;
          const active = progress >= idx / processSteps.length;
          const textBlock = (
            <div className={`space-y-2.5 ${textOnRight ? "md:text-left" : "md:text-right"}`}>
              <span
                className={`inline-flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white transition-colors duration-300 ${active ? "bg-primary" : "bg-slate-300"
                  }`}
              >
                {idx + 1}
              </span>
              <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          );
          const iconBlock = (
            <div
              className={`flex items-center justify-center transition-colors duration-300 ${active ? "text-primary" : "text-slate-300"
                }`}
            >
              {icons[idx]}
            </div>
          );

          return (
            <div
              key={s.step}
              className="grid items-center gap-8 md:grid-cols-2 md:gap-20"
            >
              <div className={textOnRight ? "md:order-1" : "md:order-2"}>{iconBlock}</div>
              <div className={textOnRight ? "md:order-2" : "md:order-1"}>{textBlock}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PortfolioCards() {
  const items = [
    [
      "/products/$slug",
      "online-ups",
      "Online UPS Systems",
      "1 kVA – 500 kVA double-conversion UPS from Vertiv (Liebert), Hitachi Hi-Rel, APC, Delta, and BPE.",
    ],
    [
      "/products/$slug",
      "smf-batteries",
      "SMF, Tubular & Lithium Batteries",
      "Exide SMF VRLA (7Ah–65Ah), PowerSafe Plus, Hitachi, Vertiv, and Chloride backup batteries.",
    ],
    [
      "/products/$slug",
      "servo-stabilizers",
      "Servo Voltage Stabilizers",
      "10 kVA – 500 kVA single & three-phase air/oil-cooled stabilizers for machinery and IT loads.",
    ],
    [
      "/products/$slug",
      "inverters",
      "Inverters & DC Chargers",
      "Pure sine wave inverters (1–5 kVA) from Genus & Luminous, plus Stallion DSP battery chargers.",
    ],
    [
      "/solutions/$slug",
      "data-center-industrial",
      "Data Centre & Industrial",
      "Vertiv EXL S1 (300–1200 kW), Trinergy Cube, server racks, and LV/HT electrical turnkey projects.",
    ],
    [
      "/services/$slug",
      "ups-hire",
      "1–500 kVA UPS Hire & AMC",
      "Temporary UPS rental for events & outages, plus 24/7 breakdown support and remote monitoring.",
    ],
  ] as const;

  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([to, slug, title, desc]) => {
        const imgMap: Record<string, string> = {
          "online-ups": "/products/online-ups.jpg",
          "smf-batteries": "/products/smf-batteries.jpg",
          "servo-stabilizers": "/products/servo-stabilizers.jpg",
          inverters: "/products/inverters.jpg",
          "data-center-industrial": "/products/industrial-ups.jpg",
          "ups-hire": "/services/ups-hire.jpg",
        };
        const img = imgMap[slug] ?? "/products/online-ups.jpg";
        return (
          <Link
            key={`${to}-${slug}`}
            to={to}
            params={{ slug }}
            className={`${card} animate-fade-up flex flex-col justify-between`}
          >
            <div>
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                <img src={img} alt={title} className="h-full w-full object-cover" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </div>
            <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
              Explore <ArrowRight className="h-3.5 w-3.5" />
            </p>
          </Link>
        );
      })}
    </div>
  );
}

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Powerforce Energy Solution | UPS, Batteries & Power Solutions" },
      {
        name: "description",
        content:
          "Powerforce Energy Solution Pvt. Ltd. supplies and supports UPS systems, batteries, voltage stabilizers, and electrical-infrastructure solutions across India.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-50/80 via-white to-blue-50/70 pt-36 pb-0 md:pt-44">
        <div className="mx-auto max-w-6xl px-6 pb-16">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column */}
            <div className="animate-fade-up lg:col-span-6">
              <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Power your <br className="hidden sm:inline" />
                operations{" "}
                <span className="font-serif font-normal italic text-primary">non-stop</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                Online UPS, industrial batteries, and voltage stabilization—engineered, installed,
                and supported 24/7 by Powerforce across Gujarat &amp; India.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/quote"
                  className="inline-flex items-center gap-2.5 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md"
                >
                  Get a Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3.5 text-sm font-semibold text-foreground shadow-sm"
                >
                  Explore Products
                </Link>
              </div>
            </div>

            {/* Right Column: 3D Realistic Animated UPS & Battery System (No Card) */}
            <div className="relative mx-auto w-full max-w-xl lg:col-span-6 lg:ml-auto lg:mr-0 lg:translate-x-6">
              <svg
                viewBox="0 0 600 440"
                className="h-auto w-full drop-shadow-2xl"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                role="img"
                aria-label="3D Powerforce Online UPS and Battery Bank System with animated power flow"
              >
                <defs>
                  <linearGradient id="upsFront" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1e293b" />
                    <stop offset="100%" stopColor="#0f172a" />
                  </linearGradient>
                  <linearGradient id="upsSide" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#334155" />
                    <stop offset="100%" stopColor="#1e293b" />
                  </linearGradient>
                  <linearGradient id="upsTop" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#475569" />
                    <stop offset="100%" stopColor="#334155" />
                  </linearGradient>
                  <linearGradient id="blueAccent" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#38bdf8" />
                    <stop offset="100%" stopColor="#0284c7" />
                  </linearGradient>
                  <linearGradient id="emeraldCharge" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#34d399" />
                    <stop offset="100%" stopColor="#10b981" />
                  </linearGradient>
                  <filter id="neonGlow" x="-60%" y="-60%" width="220%" height="220%">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Floor Shadow */}
                <ellipse cx="300" cy="396" rx="240" ry="22" fill="#0f172a" opacity="0.16" />

                {/* Bottom Status Pill */}
                <g transform="translate(195, 404)">
                  <rect width="210" height="24" rx="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                  <circle cx="16" cy="12" r="3.5" fill="#10b981" filter="url(#neonGlow)" />
                  <text x="27" y="15.5" fontSize="8.5" fontWeight="700" fill="#e0f2fe" fontFamily="system-ui, sans-serif" letterSpacing="0.5">
                    1–500 kVA · 24/7 PROTECTED
                  </text>
                </g>

                {/* Grid / Solar Input Badge (Far Left) */}
                <g transform="translate(12, 188)">
                  <rect width="62" height="52" rx="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.2" />
                  <path d="M33 12L24 25H31L29 36L38 23H31L33 12Z" fill="#38bdf8" filter="url(#neonGlow)" />
                  <text x="31" y="45" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#e0f2fe" fontFamily="system-ui, sans-serif">
                    INPUT
                  </text>
                </g>
                <path d="M74 214 L105 214" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" filter="url(#neonGlow)" className="animate-flow" />

                {/* 3D Online UPS Tower (Left) */}
                <g>
                  <polygon points="105,82 225,52 295,74 175,104" fill="url(#upsTop)" />
                  <polygon points="225,52 295,74 295,368 225,388" fill="url(#upsSide)" />
                  <polygon points="105,82 225,52 225,388 105,368" fill="url(#upsFront)" stroke="#38bdf8" strokeWidth="1.5" />
                  <rect x="114" y="96" width="5" height="256" rx="2.5" fill="url(#blueAccent)" filter="url(#neonGlow)" />
                  <rect x="132" y="106" width="76" height="48" rx="6" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />
                  <circle cx="144" cy="119" r="3.5" fill="#10b981" filter="url(#neonGlow)" />
                  <text x="153" y="122" fontSize="9" fontWeight="700" fill="#38bdf8" fontFamily="system-ui, sans-serif">
                    ONLINE UPS
                  </text>
                  <text x="142" y="136" fontSize="9" fontWeight="700" fill="#a7f3d0" fontFamily="system-ui, sans-serif">
                    230V · 99.9%
                  </text>
                  <path d="M142 146 Q150 140, 158 146 T174 146 T190 146" stroke="#38bdf8" strokeWidth="1.5" fill="none" />
                  <g fill="#334155">
                    <rect x="132" y="170" width="76" height="6" rx="3" />
                    <rect x="132" y="184" width="76" height="6" rx="3" />
                    <rect x="132" y="198" width="76" height="6" rx="3" />
                    <rect x="132" y="212" width="76" height="6" rx="3" />
                  </g>
                  <rect x="132" y="236" width="76" height="32" rx="5" fill="#020617" stroke="#0ea5e9" strokeWidth="1" />
                  <text x="170" y="250" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#7dd3fc" fontFamily="system-ui, sans-serif">
                    SERVO STABILIZER
                  </text>
                  <text x="170" y="261" textAnchor="middle" fontSize="7" fontWeight="600" fill="#34d399" fontFamily="system-ui, sans-serif">
                    ±1% REGULATION
                  </text>
                  <rect x="132" y="318" width="76" height="22" rx="5" fill="#0284c7" opacity="0.25" stroke="#38bdf8" strokeWidth="1" />
                  <text x="170" y="333" textAnchor="middle" fontSize="9" fontWeight="700" fill="#e0f2fe" fontFamily="system-ui, sans-serif">
                    POWERFORCE
                  </text>
                </g>

                {/* 3D Modular Battery Rack (Right) */}
                <g>
                  <polygon points="340,122 465,94 525,114 400,142" fill="url(#upsTop)" />
                  <polygon points="465,94 525,114 525,368 465,388" fill="url(#upsSide)" />
                  <polygon points="340,122 465,94 465,388 340,368" fill="url(#upsFront)" stroke="#10b981" strokeWidth="1.5" />
                  {[0, 1, 2, 3].map((idx) => {
                    const y = 148 + idx * 54;
                    return (
                      <g key={idx}>
                        <rect x="356" y={y} width="92" height="38" rx="6" fill="#020617" stroke="#334155" strokeWidth="1.2" />
                        <rect x="366" y={y + 12} width="58" height="14" rx="3" fill="url(#emeraldCharge)" filter="url(#neonGlow)" />
                        <circle cx="436" cy={y + 19} r="3.5" fill="#38bdf8" filter="url(#neonGlow)" />
                      </g>
                    );
                  })}
                </g>

                {/* Glowing Electricity Flow Cables */}
                <path d="M295 220 C315 220, 320 220, 340 220" stroke="#34d399" strokeWidth="5" strokeLinecap="round" opacity="0.35" filter="url(#neonGlow)" />
                <path d="M295 220 C315 220, 320 220, 340 220" stroke="#10b981" strokeWidth="3" strokeLinecap="round" className="animate-flow" />
                <path d="M295 280 C315 280, 320 280, 340 280" stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" opacity="0.35" filter="url(#neonGlow)" />
                <path d="M295 280 C315 280, 320 280, 340 280" stroke="#0ea5e9" strokeWidth="3" strokeLinecap="round" className="animate-flow" />
                {/* Output Power Line -> Protected Load */}
                <path d="M525 240 L548 240" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" filter="url(#neonGlow)" className="animate-flow" />
                <g transform="translate(546, 214)">
                  <rect width="46" height="52" rx="10" fill="#0f172a" stroke="#f59e0b" strokeWidth="1.2" />
                  <path d="M15 26L23 18L31 26V34H25V29H21V34H15V26Z" fill="#f59e0b" filter="url(#neonGlow)" />
                  <text x="23" y="45" textAnchor="middle" fontSize="7" fontWeight="700" fill="#fef3c7" fontFamily="system-ui, sans-serif">
                    LOAD
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Impact / Metrics Card (Light Theme) */}
          <div className="mt-14 rounded-3xl border border-slate-200/80 bg-white/90 p-6 shadow-lg backdrop-blur-md md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-5">
              <div>
                <h2 className="text-xl font-bold text-foreground md:text-2xl">
                  Powerforce at a Glance
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  End-to-end power backup, conditioning, and electrical infrastructure.
                </p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { icon: Building2, value: "5,942+", label: "Projects Completed" },
                { icon: Headphones, value: "32+", label: "Skilled Professionals" },
                { icon: BatteryCharging, value: "70,000+", label: "Service Hours" },
                { icon: Globe2, value: "5,789+", label: "Satisfied Clients" },
              ].map(({ icon: Icon, value, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3.5 rounded-2xl border border-slate-100 bg-slate-50/90 p-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-foreground md:text-2xl">{value}</div>
                    <div className="text-xs font-medium text-muted-foreground">{label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3-Pillar Green Strip */}
      <section className="bg-gradient-to-r from-sky-900 via-blue-900 to-slate-900 px-6 py-10 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            {
              icon: BatteryCharging,
              title: "Power Backup & Storage",
              desc: "Online/offline UPS systems and SMF, tubular, and lithium batteries.",
            },
            {
              icon: ShieldCheck,
              title: "Power Conditioning",
              desc: "Servo stabilizers, isolation transformers, and power conditioners.",
            },
            {
              icon: Cpu,
              title: "Lifecycle & MEP Services",
              desc: "AMC contracts, remote monitoring, rental, relocation, and electrical projects.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10">
                <Icon className="h-5 w-5 text-sky-200" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{title}</h3>
                <p className="mt-1 text-sm text-sky-100/85">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4-Step Process: Assess -> Design -> Install -> Support */}
      <section className="bg-muted/30 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">
              How We Work
            </p>
            <h2 className="mt-2 text-3xl font-bold text-foreground">
              From Site Study to 24/7 Support
            </h2>
            <p className="mt-3 text-muted-foreground">
              We go beyond selling equipment—guiding every installation from initial site study to
              ongoing maintenance and monitoring.
            </p>
          </div>
          <ProcessTimeline />
        </div>
      </section>

      {/* Brands Marquee (Right-to-Left) */}
      <section className="border-t bg-muted/20 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Equipment &amp; Technology Brands We Supply &amp; Support
          </p>
        </div>
        <div className="relative mt-10 overflow-hidden py-4">
          <div className="animate-marquee flex w-max items-center gap-16 whitespace-nowrap px-8">
            {[...brands, ...brands].map((b, i) => {
              const brandLogos: Record<string, { src: string; scale?: string }> = {
                "Hitachi / Hitachi Hi-Rel": { src: "/logo/hitachi.png", scale: "scale-95" },
                "Vertiv (Liebert)": { src: "/logo/virtiv.png", scale: "scale-110" },
                "APC / Schneider Electric": { src: "/logo/APC.png", scale: "scale-125" },
                Exide: { src: "/logo/exide.png", scale: "scale-125" },
                Delta: { src: "/logo/delta.png", scale: "scale-110" },
                BPE: { src: "/logo/BPE.png", scale: "scale-110" },
                Comtech: { src: "/logo/comptech.png", scale: "scale-105" },
                Chloride: { src: "/logo/Chloride.png", scale: "scale-150" },
                Genus: { src: "/logo/genus.png", scale: "scale-90" },
                Luminous: { src: "/logo/luminous.png", scale: "scale-105" },
                Stallion: { src: "/logo/stallion.png", scale: "scale-105" },
              };
              const logo = brandLogos[b];
              return (
                <div
                  key={`${b}-${i}`}
                  className="flex items-center gap-3.5 text-slate-600 opacity-90"
                >
                  {logo ? (
                    <div className="flex h-24 w-52 items-center justify-center p-2">
                      <img
                        src={logo.src}
                        alt={b}
                        className={`max-h-full max-w-full object-contain mix-blend-multiply brightness-110 contrast-125 drop-shadow-[0_0_1px_rgba(0,0,0,0.9)] ${logo.scale ?? ""}`}
                      />
                    </div>
                  ) : (
                    <span className="text-lg font-semibold tracking-tight text-slate-700">{b}</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
              <p className="mt-2 text-muted-foreground">
                Reliable power-backup and conditioning equipment for every scale.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {products.slice(0, 4).map((item) => {
              const slug = slugify(item);
              const img = productImages[slug] ?? "/products/online-ups.jpg";
              const summary =
                productDetails[slug]?.summary ??
                "Reliable power-backup and conditioning equipment from Powerforce.";
              return (
                <Link
                  key={item}
                  to="/products/$slug"
                  params={{ slug }}
                  className={`${card} animate-fade-up flex flex-col justify-between p-5`}
                >
                  <div>
                    <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                      <img src={img} alt={item} className="h-full w-full object-contain p-2" />
                    </div>
                    <h3 className="font-semibold text-foreground">{item}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="border-t bg-muted/10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Featured Services</h2>
              <p className="mt-2 text-muted-foreground">
                Lifecycle engineering, monitoring, and 24/7 breakdown support.
              </p>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              All Services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((item) => {
              const slug = slugify(item);
              const img = serviceImages[slug] ?? "/services/ups-maintenance-contracts.jpg";
              const summary =
                serviceDetails[slug]?.summary ??
                "End-to-end UPS, battery, and power-infrastructure support from Powerforce.";
              return (
                <Link
                  key={item}
                  to="/services/$slug"
                  params={{ slug }}
                  className={`${card} animate-fade-up flex flex-col justify-between p-5`}
                >
                  <div>
                    <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                      <img src={img} alt={item} className="h-full w-full object-cover" />
                    </div>
                    <h3 className="font-semibold text-foreground">{item}</h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {summary}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Reviews Carousel */}
      <ReviewsCarousel />
    </div>
  );
}

const reviews = [
  {
    quote:
      "Powerforce sized and commissioned our 60 kVA online UPS and battery bank on schedule. Zero downtime during peak summer grid fluctuations.",
    name: "Rajesh Patel",
    role: "IT Infrastructure Lead · Ahmedabad",
  },
  {
    quote:
      "Their servo stabilizer and AMC support have kept our CNC production line running smoothly. Rapid engineer response whenever we need a checkup.",
    name: "Nitin Desai",
    role: "Plant Operations · Vadodara",
  },
  {
    quote:
      "Dependable backup for our diagnostic imaging and lab equipment. The team handles everything from battery monitoring to annual maintenance.",
    name: "Dr. Meera Shah",
    role: "Diagnostic Centre Director · Surat",
  },
  {
    quote:
      "We hired a 200 kVA UPS setup for our annual corporate summit. Delivery, battery bank configuration, and decommissioning were completely seamless.",
    name: "Kiran Joshi",
    role: "Facilities Manager · Gandhinagar",
  },
  {
    quote:
      "Exide SMF batteries and Hitachi UPS units supplied by Powerforce have outperformed our previous setup with consistent backup times.",
    name: "Suresh Nair",
    role: "Branch Operations · Rajkot",
  },
  {
    quote:
      "Their engineering team conducted a thorough power audit and installed an isolation transformer that eliminated our recurring PLC faults.",
    name: "Amitabh Kulkarni",
    role: "Automation Head · Bharuch",
  },
];

function ReviewsCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % reviews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const prev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);
  const next = () => setIndex((i) => (i + 1) % reviews.length);

  const visibleReviews = [
    reviews[index % reviews.length]!,
    reviews[(index + 1) % reviews.length]!,
    reviews[(index + 2) % reviews.length]!,
  ];

  return (
    <section className="border-t bg-muted/30 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Client Feedback
          </p>
          <h2 className="mt-2 text-3xl font-bold text-foreground">
            Trusted by Businesses Across Gujarat
          </h2>
        </div>

        <div className="relative mt-10 flex items-center gap-3">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white text-foreground shadow-sm"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex-1 overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-in-out [--step:100%] md:[--step:33.333333%]"
              style={{
                transform: `translateX(calc(${index} * -1 * var(--step)))`,
              }}
            >
              {[...reviews, reviews[0]!, reviews[1]!].map((r, i) => (
                <div key={`${r.name}-${i}`} className="w-full shrink-0 px-2 md:w-1/3">
                  <div className={`${card} flex h-full flex-col justify-between`}>
                    <div>
                      <div className="flex gap-1 text-amber-500">
                        {Array.from({ length: 5 }).map((_, starIdx) => (
                          <Star key={starIdx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        “{r.quote}”
                      </p>
                    </div>
                    <div className="mt-5 border-t pt-4">
                      <div className="text-sm font-semibold text-foreground">{r.name}</div>
                      <div className="text-xs text-muted-foreground">{r.role}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border bg-white text-foreground shadow-sm"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
