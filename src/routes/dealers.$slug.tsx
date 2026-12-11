import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Page, card, company, dealers, slugify } from "../components/site";

export const Route = createFileRoute("/dealers/$slug")({
  head: ({ params }) => {
    const title = dealers.find((d) => slugify(d) === params.slug) ?? "Regional Dealers";
    return { meta: [{ title: `${title} | Powerforce Energy Solution` }] };
  },
  component: DealerDetailPage,
});

function DealerDetailPage() {
  const { slug } = Route.useParams();
  const title = dealers.find((d) => slugify(d) === slug) ?? slug.replace(/-/g, " ");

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
      <div className={`${card} max-w-3xl space-y-4`}>
        <h2 className="text-xl font-bold text-foreground">Connect with {title} Support</h2>
        <p className="text-muted-foreground">
          For dealership inquiries, regional distribution, or on-site service in {title}, reach out
          to our Ahmedabad headquarters at {company.email} or call {company.phones[0]}.
        </p>
        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Send Dealer Inquiry <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
