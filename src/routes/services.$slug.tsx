import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Page, card, services, slugify } from "../components/site";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const title = services.find((s) => slugify(s) === params.slug) ?? "Service Details";
    return { meta: [{ title: `${title} | Powerforce Energy Solution` }] };
  },
  component: ServiceDetailPage,
});

const serviceDetails: Record<string, { summary: string; includes: string[] }> = {
  "amc-contracts": {
    summary:
      "Comprehensive and non-comprehensive Annual Maintenance Contracts (AMCs) for UPS systems, servo stabilizers, and battery banks across Gujarat and pan-India.",
    includes: [
      "Scheduled quarterly preventive maintenance & thermal inspection",
      "Priority 24/7 breakdown response and standby unit support",
      "Detailed health reports with load, ripple, and battery impedance logs",
    ],
  },
  "battery-monitoring": {
    summary:
      "Continuous cell-level voltage, temperature, and internal-resistance monitoring to catch weak batteries before they cause a backup failure.",
    includes: [
      "String and individual block voltage & impedance tracking",
      "Early-warning alerts for thermal runaway or sulfation",
      "Capacity testing and planned replacement scheduling",
    ],
  },
  "ups-hire-service": {
    summary:
      "Flexible short-term and long-term UPS rental (1 kVA to 500 kVA) with battery banks, cabling, and on-site commissioning for events, shutdowns, and temporary loads.",
    includes: [
      "Rapid delivery and installation across Ahmedabad and Gujarat",
      "Tested online UPS units with matched SMF battery banks",
      "Full technical support throughout the rental period",
    ],
  },
  "remote-monitoring": {
    summary:
      "Real-time SNMP/Modbus telemetry and cloud dashboards for multi-site UPS, battery, and power-quality visibility from anywhere.",
    includes: [
      "Instant SMS/email alerts for grid failure, overload, or low battery",
      "Centralized multi-branch status monitoring",
      "Historical uptime and power-event analytics",
    ],
  },
  "relocation-decommissioning": {
    summary:
      "Safe disconnection, rigging, transport, and re-commissioning of heavy UPS systems, battery racks, and stabilizers during office or plant moves.",
    includes: [
      "Pre-move site power & earthing audit at the new location",
      "Safe battery bank dismantling, packing, and re-termination",
      "Full load-bank verification after re-installation",
    ],
  },
  "247-support": {
    summary:
      "Round-the-clock emergency engineering support for critical healthcare, data centre, and industrial power infrastructure.",
    includes: [
      "24/7 phone & on-site breakdown dispatch",
      "Spares availability for major UPS and stabilizer brands",
      "Root-cause analysis after every power incident",
    ],
  },
};

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const title = services.find((s) => slugify(s) === slug) ?? slug.replace(/-/g, " ");
  const extra = serviceDetails[slug];

  return (
    <Page
      title={title}
      sub="Lifecycle engineering, monitoring, and rapid-response support from Powerforce."
    >
      <div className="mb-6">
        <Link
          to="/services"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all services
        </Link>
      </div>
      <div className={`${card} max-w-3xl space-y-5`}>
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
          alt={title}
          className="h-60 w-full rounded-xl object-cover"
        />
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        <p className="leading-relaxed text-muted-foreground">
          {extra?.summary ??
            `Our trained field engineers deliver ${title.toLowerCase()} across Ahmedabad, Gujarat, and pan-India client sites—helping maximize uptime, extend battery life, and prevent unplanned outages.`}
        </p>

        {extra && (
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              What&apos;s Included
            </h3>
            <ul className="mt-3 space-y-2.5">
              {extra.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Schedule Service <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
