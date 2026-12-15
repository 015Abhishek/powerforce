import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { DetailSidebar, Page, card, serviceImages, services, slugify } from "../components/site";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const title = services.find((s) => slugify(s) === params.slug) ?? "Service Details";
    return { meta: [{ title: `${title} | Powerforce Energy Solution` }] };
  },
  component: ServiceDetailPage,
});

const serviceDetails: Record<
  string,
  { summary: string; includes: string[]; idealFor: string }
> = {
  "ups-maintenance-contracts": {
    summary:
      "Comprehensive and non-comprehensive Annual Maintenance Contracts (AMCs) for UPS systems, servo stabilizers, and battery banks across Gujarat and pan-India.",
    includes: [
      "Scheduled quarterly preventive maintenance & thermal inspection",
      "Priority 24/7 breakdown response and standby unit support",
      "Detailed health reports with load, ripple, and battery impedance logs",
      "Genuine spare parts replacement and firmware/calibration checks",
    ],
    idealFor: "Hospitals, data centres, banks, and manufacturing plants requiring guaranteed uptime.",
  },
  "battery-monitoring": {
    summary:
      "Continuous cell-level voltage, temperature, and internal-resistance monitoring to catch weak batteries before they cause a backup failure.",
    includes: [
      "String and individual block voltage & impedance tracking",
      "Early-warning alerts for thermal runaway or sulfation",
      "Capacity testing and planned replacement scheduling",
      "Detailed cell-health trend reports for audit compliance",
    ],
    idealFor: "Critical UPS rooms, telecom sites, and multi-tier SMF/VRLA or tubular battery banks.",
  },
  "remote-monitoring": {
    summary:
      "Real-time SNMP/Modbus telemetry and cloud dashboards for multi-site UPS, battery, and power-quality visibility from anywhere.",
    includes: [
      "Instant SMS/email alerts for grid failure, overload, or low battery",
      "Centralized multi-branch status monitoring",
      "Historical uptime and power-event analytics",
      "Integration with existing BMS and SCADA infrastructure",
    ],
    idealFor: "Multi-branch enterprises, ATMs, retail chains, and unattended server closets.",
  },
  "ups-hire": {
    summary:
      "Flexible short-term and long-term UPS rental (1 kVA to 500 kVA) with battery banks, cabling, and on-site commissioning for events, shutdowns, and temporary loads.",
    includes: [
      "Rapid delivery and installation across Ahmedabad and Gujarat",
      "Tested online UPS units with matched SMF battery banks",
      "Full technical support throughout the rental period",
      "Seamless decommissioning and pickup once your event or shutdown ends",
    ],
    idealFor: "Planned plant shutdowns, corporate events, exhibitions, and emergency backup.",
  },
  "relocation-disposal": {
    summary:
      "Safe disconnection, rigging, transport, and re-commissioning of heavy UPS systems, battery racks, and stabilizers during office or plant moves.",
    includes: [
      "Pre-move site power & earthing audit at the new location",
      "Safe battery bank dismantling, packing, and re-termination",
      "Full load-bank verification after re-installation",
      "Eco-compliant disposal and recycling of end-of-life batteries",
    ],
    idealFor: "Office relocations, data-centre consolidations, and facility upgrades.",
  },
  installation: {
    summary:
      "Turnkey site preparation, cabling, switchgear integration, and full-load commissioning for single-phase and three-phase UPS and stabilizer systems.",
    includes: [
      "Site layout, ventilation, and earthing verification",
      "Precision busbar, MCCB/ACB switchgear, and battery rack installation",
      "Full-load bank testing and harmonic verification before handover",
      "Operator training and complete as-built documentation",
    ],
    idealFor: "New commercial buildings, factories, diagnostic centres, and server rooms.",
  },
  "power-audits": {
    summary:
      "Comprehensive harmonic, power-quality, load-profile, and earthing diagnostics to eliminate equipment faults, tripping, and energy waste.",
    includes: [
      "7-day power-quality logging for sags, swells, transients, and THD",
      "Thermal imaging of distribution panels, breakers, and busbars",
      "Neutral-to-earth voltage and earthing resistance measurement",
      "Actionable engineering report with kVA sizing and mitigation steps",
    ],
    idealFor: "Facilities experiencing unexplained PLC/CNC faults, breaker trips, or high power bills.",
  },
  "24-7-breakdown-support": {
    summary:
      "Round-the-clock emergency engineering support for critical healthcare, data centre, and industrial power infrastructure.",
    includes: [
      "24/7 phone & on-site breakdown dispatch across Gujarat",
      "Ready spares inventory for major UPS and stabilizer brands",
      "Temporary bypass or rental UPS deployment during major repairs",
      "Root-cause analysis after every power incident",
    ],
    idealFor: "Mission-critical operations that cannot afford extended power downtime.",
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
      <div className="grid gap-8 lg:grid-cols-12">
        <div className={`${card} space-y-5 lg:col-span-8`}>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl">
          <img
            src={serviceImages[slug] ?? "/services/ups-maintenance-contracts.jpg"}
            alt={title}
            className="h-full w-full object-cover"
          />
        </div>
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
        <div className="lg:col-span-4">
          <DetailSidebar title="Book This Service" />
        </div>
      </div>
    </Page>
  );
}
