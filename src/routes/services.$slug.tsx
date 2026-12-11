import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Page, card, services, slugify } from "../components/site";

export const Route = createFileRoute("/services/$slug")({
  head: ({ params }) => {
    const title = services.find((s) => slugify(s) === params.slug) ?? "Service Details";
    return { meta: [{ title: `${title} | Powerforce Energy Solution` }] };
  },
  component: ServiceDetailPage,
});

function ServiceDetailPage() {
  const { slug } = Route.useParams();
  const title = services.find((s) => slugify(s) === slug) ?? slug.replace(/-/g, " ");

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
      <div className={`${card} max-w-3xl space-y-4`}>
        <img
          src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80"
          alt={title}
          className="h-60 w-full rounded-xl object-cover"
        />
        <h2 className="text-xl font-bold text-foreground">{title}</h2>
        <p className="text-muted-foreground">
          Our trained field engineers deliver {title.toLowerCase()} across Ahmedabad, Gujarat, and
          pan-India client sites—helping maximize uptime, extend battery life, and prevent
          unplanned outages.
        </p>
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
