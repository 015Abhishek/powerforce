import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { DetailSidebar, Page, card, company, dealers, slugify } from "../components/site";

export const Route = createFileRoute("/dealers/$slug")({
  head: ({ params }) => {
    const title = dealers.find((d) => slugify(d) === params.slug) ?? "Regional Dealers";
    return { meta: [{ title: `${title} | Powerforce Energy Solution` }] };
  },
  component: DealerDetailPage,
});

const regionDetails: Record<string, { hubs: string; note: string }> = {
  "north-india": {
    hubs: "Delhi NCR, Jaipur, Chandigarh, Lucknow",
    note: "Coordinated sales, UPS/stabilizer dispatch, and AMC support across North India's commercial and industrial corridors.",
  },
  "west-india": {
    hubs: "Ahmedabad (HQ), Surat, Vadodara, Rajkot, Mumbai, Pune",
    note: "Direct headquarters support from Ahmedabad with rapid same-day or next-day engineer dispatch across Gujarat and Maharashtra.",
  },
  "south-india": {
    hubs: "Bengaluru, Chennai, Hyderabad, Kochi",
    note: "Partner-backed installation, battery bank commissioning, and IT/data-centre power protection across South India.",
  },
  "east-india": {
    hubs: "Kolkata, Bhubaneswar, Patna, Guwahati",
    note: "Authorized distribution and on-site service coordination for commercial, healthcare, and industrial clients in East India.",
  },
};

function DealerDetailPage() {
  const { slug } = Route.useParams();
  const title = dealers.find((d) => slugify(d) === slug) ?? slug.replace(/-/g, " ");
  const extra = regionDetails[slug];

  return (
    <Page
      title={`${title} Network`}
      sub="Authorized sales, installation, and on-site service coordination."
    >
      <div className="mb-6">
        <Link
          to="/dealers"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to dealer network
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <div className={`${card} space-y-5 lg:col-span-8`}>
        <h2 className="text-xl font-bold text-foreground">Connect with {title} Support</h2>
        <p className="leading-relaxed text-muted-foreground">
          {extra?.note ??
            `For dealership inquiries, regional distribution, or on-site service in ${title}, reach out to our Ahmedabad headquarters.`}
        </p>

        {extra && (
          <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-4 text-sm text-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <div>
              <span className="font-semibold">Key Service Hubs: </span>
              <span className="text-muted-foreground">{extra.hubs}</span>
            </div>
          </div>
        )}

        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>Authorized UPS, battery, and servo stabilizer supply</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>Site survey, load sizing, and commissioning coordination</span>
          </li>
          <li className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
            <span>
              Direct HQ desk: {company.email} · {company.phones[0]}
            </span>
          </li>
        </ul>

        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Send Dealer Inquiry <ArrowRight className="h-4 w-4" />
        </Link>
        </div>
        <div className="lg:col-span-4">
          <DetailSidebar title="Regional Desk" />
        </div>
      </div>
    </Page>
  );
}
