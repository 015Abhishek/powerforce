import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, services, serviceDetails, serviceImages, slugify, card } from "../components/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Support & Services | Powerforce Energy Solution" },
      { name: "description", content: "Keeping your power systems healthy, all year round." },
      { property: "og:title", content: "Support & Services | Powerforce Energy Solution" },
      { property: "og:description", content: "Keeping your power systems healthy, all year round." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Page title="Support & Services" sub="Keeping your power systems healthy, all year round.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((s) => {
          const slug = slugify(s);
          const img = serviceImages[slug] ?? "/services/ups-maintenance-contracts.jpg";
          const summary =
            serviceDetails[slug]?.summary ??
            "End-to-end UPS, battery, and power-infrastructure support from Powerforce.";
          return (
            <Link
              key={s}
              to="/services/$slug"
              params={{ slug }}
              className={`${card} animate-fade-up flex flex-col justify-between`}
            >
              <div>
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                  <img
                    src={img}
                    alt={s}
                    className="h-full w-full object-cover"
                  />
                </div>
                <h3 className="font-semibold text-foreground">{s}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {summary}
                </p>
              </div>
              <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </p>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
