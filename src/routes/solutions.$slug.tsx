import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { DetailSidebar, Page, card, slugify, solutions } from "../components/site";

export const Route = createFileRoute("/solutions/$slug")({
  head: ({ params }) => {
    const match = solutions.find(([t]) => slugify(t) === params.slug);
    return {
      meta: [{ title: `${match?.[0] ?? "Solution"} | Powerforce Energy Solution` }],
    };
  },
  component: SolutionDetailPage,
});

const solutionContent: Record<
  string,
  { overview: string; highlights: string[]; equipment: string[] }
> = {
  "home-office": {
    overview:
      "Designed for residential setups, home offices, and workstations that need clean, silent, and uninterrupted power during grid outages and voltage dips.",
    highlights: [
      "Pure sine-wave output safe for laptops, routers, and sensitive electronics",
      "Compact footprint with low-noise operation and fast changeover",
      "Long-life SMF VRLA or tubular battery pairing for extended backup",
    ],
    equipment: ["Offline UPS (600 VA – 2 kVA)", "Home & Office Inverters", "SMF & Tubular Batteries"],
  },
  business: {
    overview:
      "Built for SMEs, retail POS, clinics, banks, and commercial offices where downtime disrupts billing, diagnostics, or daily operations.",
    highlights: [
      "True double-conversion online UPS protection (1 kVA – 60 kVA)",
      "Servo voltage stabilization to prevent brownout and surge damage",
      "Remote monitoring alerts for battery health and load status",
    ],
    equipment: ["Online UPS Systems", "Servo Voltage Stabilizers", "Battery Monitoring"],
  },
  "data-centre-industry": {
    overview:
      "Mission-critical power architecture for server rooms, data centres, CNC/PLC manufacturing lines, and heavy industrial plants.",
    highlights: [
      "High-capacity 3-phase UPS systems (60 kVA – 500+ kVA) with N+1 redundancy",
      "Isolation transformers & power conditioners for harmonic-free clean power",
      "Turnkey LV/HT switchgear, custom battery racks, and 24/7 AMC support",
    ],
    equipment: ["Industrial UPS", "Isolation Transformers", "Battery Racks", "Industrial Power Lines"],
  },
};

const solutionImages: Record<string, string> = {
  "home-office": "/solutions/home-office.jpg",
  "business-commercial": "/products/online-ups.jpg",
  "data-center-industrial": "/products/industrial-ups.jpg",
};

function SolutionDetailPage() {
  const { slug } = Route.useParams();
  const match = solutions.find(([t]) => slugify(t) === slug);
  const title = match?.[0] ?? slug.replace(/-/g, " ");
  const desc =
    match?.[1] ?? "Tailored power-backup and conditioning solutions for your environment.";
  const extra = solutionContent[slug];

  return (
    <Page title={title} sub={desc}>
      <div className="mb-6">
        <Link
          to="/solutions"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all solutions
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className={`${card} space-y-6 lg:col-span-8`}>
        <div className="h-72 w-full overflow-hidden rounded-xl bg-gradient-to-b from-[#d6dadb] via-[#e2e5e7] to-[#eceeef] md:h-80">
          <img
            src={solutionImages[slug] ?? "/products/online-ups.jpg"}
            alt={title}
            className="mx-auto h-full w-auto object-contain [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
          />
        </div>
        <div>
          <h2 className="text-xl font-bold text-foreground">
            End-to-End {title} Power Protection
          </h2>
          <p className="mt-2 leading-relaxed text-muted-foreground">
            {extra?.overview ??
              `From initial site assessment and load calculation to installation, commissioning, and ongoing maintenance, Powerforce delivers dependable continuity for ${title.toLowerCase()} environments.`}
          </p>
        </div>

        {extra && (
          <>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Key Benefits
              </h3>
              <ul className="mt-3 space-y-2.5">
                {extra.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                Recommended Equipment
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {extra.equipment.map((eq) => (
                  <span
                    key={eq}
                    className="rounded-full border border-border bg-slate-50 px-3.5 py-1 text-xs font-medium text-foreground"
                  >
                    {eq}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Discuss Your Requirement <ArrowRight className="h-4 w-4" />
        </Link>
        </div>
        <div className="lg:col-span-4">
          <DetailSidebar title="Discuss Your Setup" />
        </div>
      </div>
    </Page>
  );
}
