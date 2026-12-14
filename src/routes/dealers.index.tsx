import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin } from "lucide-react";
import { Page, card } from "../components/site";

export const Route = createFileRoute("/dealers/")({
  head: () => ({
    meta: [
      { title: "Dealer Network | Powerforce Energy Solution" },
      { name: "description", content: "Find a partner near you, or become one." },
      { property: "og:title", content: "Dealer Network | Powerforce Energy Solution" },
      { property: "og:description", content: "Find a partner near you, or become one." },
    ],
  }),
  component: DealersPage,
});

const serviceAreas = [
  "Banaskantha",
  "Patan",
  "Gandhinagar",
  "Mehsana",
  "Sabarkantha",
  "Ahmedabad",
  "Anand",
  "Chhota Udaipur",
  "Dahod",
  "Vadodara",
  "Surat",
  "Bharuch",
  "Dang",
  "Valsad",
  "Rajkot",
  "Bhavnagar",
  "Botad",
  "Jamnagar",
  "Junagadh",
  "Kutch",
  "Morbi",
  "Surendranagar",
];

function DealersPage() {
  return (
    <Page title="Dealer Network" sub="Find a partner near you, or become one.">
      <div>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Service Areas Across Gujarat</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Direct sales, installation, and 24/7 breakdown support across 22 districts.
            </p>
          </div>
          <Link
            to="/quote"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
          >
            Request Service <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className={`${card} mt-6`}>
          <div className="grid gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {serviceAreas.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 rounded-xl border bg-slate-50/80 px-3.5 py-2.5 text-sm font-medium text-foreground"
              >
                <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}
