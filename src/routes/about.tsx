import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Page, card, company, processSteps, brands } from "../components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Incorporated in 2012 in Ahmedabad, Gujarat, Powerforce Energy Solution Pvt. Ltd. provides UPS systems, batteries, voltage stabilizers, and electrical solutions.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Page
      title="About Powerforce"
      sub="Incorporated in 2012 in Ahmedabad, Gujarat — your partner for power-backup, power-quality, and electrical-infrastructure solutions."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-bold text-foreground">Who We Are</h2>
          <p className="leading-relaxed text-muted-foreground">
            {company.name} is a specialist power-protection and electrical-solutions provider
            headquartered in Ahmedabad, Gujarat. We serve residential, commercial, industrial,
            healthcare, financial, and data-centre environments with dependable UPS systems,
            batteries, servo voltage stabilizers, inverters, and lifecycle engineering services.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Rather than offering generic hardware, our team evaluates each site’s load profile,
            power-quality challenges, and backup requirements to recommend a tailored,
            energy-efficient configuration.
          </p>
        </div>
        <div className={card}>
          <h3 className="font-semibold text-foreground">Company Highlights</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Incorporated in 2012 in Ahmedabad, Gujarat</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>14+ power-backup &amp; conditioning product lines</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>End-to-end lifecycle support &amp; 24/7 breakdown response</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Gujarat-wide &amp; pan-India service capability</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Our 4-Step Delivery Process</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((s) => (
            <div key={s.step} className={card}>
              <div className="text-xs font-bold tracking-widest text-primary">STEP {s.step}</div>
              <h3 className="mt-2 font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-emerald-50/60 p-8">
        <div>
          <h3 className="text-xl font-bold text-foreground">
            Brands We Supply &amp; Support
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">{brands.join(" · ")}</p>
        </div>
        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Request a Consultation <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
