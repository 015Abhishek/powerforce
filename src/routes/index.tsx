import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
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
import { brands, card, nav, processSteps } from "../components/site";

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
      {/* Hero Section with full-bleed generated background */}
      <section
        className="relative overflow-hidden bg-cover bg-center px-6 pt-44 pb-12 md:pt-48 md:pb-16"
        style={{ backgroundImage: "url('/hero-bg.webp')" }}
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-transparent" />
        <div className="relative mx-auto max-w-6xl animate-fade-up">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-300 backdrop-blur-sm">
              <Zap className="h-3.5 w-3.5" /> Clean Power. Reliable Continuity.
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Uninterrupted Power for Homes, Business &amp; Industry.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-200">
              Powerforce Energy Solution Pvt. Ltd. delivers tailored UPS systems, batteries,
              servo stabilizers, and lifecycle engineering services from Ahmedabad across India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/quote"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-md"
              >
                Request a Quote <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-white/90 px-7 py-3.5 text-sm font-semibold text-foreground shadow-sm"
              >
                Explore Products
              </Link>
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
              <span className="rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-primary">
                Ahmedabad · Pan-India
              </span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
              {[
                { icon: Building2, value: "2012", label: "Incorporated in Ahmedabad" },
                { icon: BatteryCharging, value: "14", label: "Product Lines" },
                { icon: Headphones, value: "24/7", label: "Breakdown Support" },
                { icon: Globe2, value: "Gujarat+", label: "Regional Service Network" },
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
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s) => (
              <div key={s.step} className={`${card} animate-fade-up`}>
                <div className="text-xs font-bold tracking-widest text-primary">STEP {s.step}</div>
                <h3 className="mt-2 text-lg font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products & Solutions */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-bold text-foreground">Core Equipment &amp; Solutions</h2>
              <p className="mt-2 text-muted-foreground">
                Engineered power-backup and conditioning systems for homes, offices, and industry.
              </p>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary"
            >
              View all 14 products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {([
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
            ] as const).map(([to, slug, title, desc]) => (
              <Link
                key={`${to}-${slug}`}
                to={to}
                params={{ slug }}
                className={`${card} animate-fade-up flex flex-col justify-between`}
              >
                <div>
                  <div className="mb-3 h-1 w-8 rounded-full bg-primary" />
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
                <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Explore <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reviews Carousel */}
      <ReviewsCarousel />

      {/* Brands */}
      <section className="border-t bg-muted/20 px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Equipment &amp; Technology Brands We Supply &amp; Support
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {brands.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1.5 rounded-full border bg-white px-4 py-1.5 text-sm font-medium text-foreground shadow-xs"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>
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
