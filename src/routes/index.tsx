import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BatteryCharging,
  Building2,
  CheckCircle2,
  Cpu,
  Globe2,
  Headphones,
  ShieldCheck,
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
      {/* Hero Section matching template aesthetic */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-100/80 via-blue-50/50 to-white px-6 pt-28 pb-12 md:pt-32 md:pb-16">
        <div className="mx-auto max-w-6xl animate-fade-up">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary shadow-sm">
                <Zap className="h-3.5 w-3.5" /> Clean Power. Reliable Continuity.
              </p>
              <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl">
                Uninterrupted Power for Homes, Business &amp; Industry.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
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
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-7 py-3.5 text-sm font-semibold text-foreground shadow-sm"
                >
                  Explore Products
                </Link>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-sky-900/10 bg-white p-2 shadow-lg">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80"
                alt="Data centre and mission-critical power infrastructure"
                className="h-72 w-full rounded-2xl object-cover md:h-96"
              />
            </div>
          </div>

          {/* Impact / Metrics Card */}
          <div className="mt-14 rounded-3xl border border-sky-900/10 bg-[#f8fafc] p-8 shadow-sm md:p-10">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground">Powerforce at a Glance</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                End-to-end power backup, conditioning, and electrical infrastructure.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
              {[
                { icon: Building2, value: "2012", label: "Incorporated in Ahmedabad" },
                { icon: BatteryCharging, value: "14", label: "Product Lines" },
                { icon: Headphones, value: "24/7", label: "Breakdown Support" },
                { icon: Globe2, value: "Gujarat+", label: "Regional Service Network" },
              ].map(({ icon: Icon, value, label }) => (
                <div key={label} className="flex flex-col items-center text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sky-100 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="mt-3 text-2xl font-bold text-foreground md:text-3xl">{value}</div>
                  <div className="mt-1 text-xs font-medium text-muted-foreground">{label}</div>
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
              Assess → Design → Install → Support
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

      {/* Explore Powerforce */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-foreground">Explore Powerforce</h2>
          <p className="mt-2 text-muted-foreground">
            Browse our product portfolio, industry solutions, and engineering services.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {([
              ["/about", "About", "Incorporated in 2012 in Ahmedabad. Power-backup and electrical solutions across Gujarat and India."],
              ["/products", "Products", "14 lines: Hitachi, Online & Offline UPS, SMF/Tubular/Lithium batteries, servo stabilizers, and inverters."],
              ["/solutions", "Solutions", "Tailored power protection for Home & Office, Commercial businesses, and Data Centres / Industry."],
              ["/services", "Services", "AMC contracts, battery & remote monitoring, 1–500 kVA UPS hire, relocation, and 24/7 support."],
              ["/dealers", "Dealers", "Sales, installation, and on-site service coordination across North, West, South, and East India."],
              ["/manufacturing", "Manufacturing", "Quality-tested power equipment, custom battery racks, and LV/ELV/HT electrical panels."],
              ["/gallery", "Gallery", "Selected UPS, battery bank, stabilizer, and switchyard installations across client sites."],
              ["/blog", "Blog", "Practical guides on UPS sizing, extending battery life, and voltage stabilization."],
            ] as const).map(([to, n, desc]) => (
              <Link
                key={to}
                to={to}
                className={`${card} animate-fade-up flex flex-col justify-between`}
              >
                <div>
                  <div className="mb-3 h-1 w-8 rounded-full bg-primary" />
                  <h3 className="font-semibold text-foreground">{n}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
                </div>
                <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                  View page <ArrowRight className="h-3.5 w-3.5" />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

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
