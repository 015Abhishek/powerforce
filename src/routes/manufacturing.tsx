import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, Cpu, ShieldCheck, Wrench } from "lucide-react";
import { Page, card } from "../components/site";

export const Route = createFileRoute("/manufacturing")({
  head: () => ({
    meta: [
      { title: "Manufacturing | Powerforce Energy Solution" },
      { name: "description", content: "Manufacturing capabilities, quality assurance and engineering infrastructure." },
      { property: "og:title", content: "Manufacturing | Powerforce Energy Solution" },
      { property: "og:description", content: "Manufacturing capabilities, quality assurance and engineering infrastructure." },
    ],
  }),
  component: ManufacturingPage,
});

const pillars = [
  {
    icon: Wrench,
    title: "Capabilities",
    desc: "Custom fabrication of powder-coated battery racks, MS enclosures, LV/ELV/HT electrical panels, and pre-wired distribution boards for commercial and industrial sites.",
    points: [
      "Heavy-duty multi-tier SMF & tubular battery stands",
      "Servo voltage stabilizer & isolation transformer assembly",
      "LV/HT switchgear and MCC/PCC panel integration",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance",
    desc: "Every unit and panel undergoes multi-stage electrical, thermal, and load-bank verification before dispatch from our Ahmedabad facility.",
    points: [
      "Full-load burn-in & surge-withstand testing",
      "Insulation resistance & earth-continuity checks",
      "BIS & ISO-aligned component traceability",
    ],
  },
  {
    icon: Cpu,
    title: "Engineering",
    desc: "In-house electrical and instrumentation engineers handle load sizing, harmonic analysis, single-line diagrams (SLDs), and turnkey site commissioning.",
    points: [
      "Site power-quality & harmonic distortion audits",
      "Redundant N+1 / 2N UPS architecture design",
      "SCADA & remote battery telemetry integration",
    ],
  },
];

function ManufacturingPage() {
  return (
    <Page
      title="Manufacturing & Engineering"
      sub="Custom-built battery racks, electrical panels, and rigorously tested power-conditioning systems."
    >
      <div className="grid gap-7 md:grid-cols-3">
        {pillars.map(({ icon: Icon, title, desc, points }) => (
          <div key={title} className={`${card} animate-fade-up flex flex-col justify-between p-7`}>
            <div>
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="text-xl font-bold text-foreground">{title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              <ul className="mt-5 space-y-2.5 border-t pt-5">
                {points.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      <div className={`${card} mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center`}>
        <div>
          <h3 className="text-lg font-bold text-foreground">Need Custom Panels or Battery Racks?</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Share your dimensions, kVA rating, or single-line diagram for a tailored fabrication quote.
          </p>
        </div>
        <Link
          to="/quote"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Request Engineering Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
