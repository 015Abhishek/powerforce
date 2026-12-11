import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Page, card, slugify, solutions } from "../components/site";

export const Route = createFileRoute("/solutions/$slug")({
  head: ({ params }) => {
    const match = solutions.find(([t]) => slugify(t) === params.slug);
    return {
      meta: [{ title: `${match?.[0] ?? "Solution"} | Powerforce Energy Solution` }],
    };
  },
  component: SolutionDetailPage,
});

function SolutionDetailPage() {
  const { slug } = Route.useParams();
  const match = solutions.find(([t]) => slugify(t) === slug);
  const title = match?.[0] ?? slug.replace(/-/g, " ");
  const desc =
    match?.[1] ?? "Tailored power-backup and conditioning solutions for your environment.";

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
      <div className={`${card} max-w-3xl space-y-4`}>
        <h2 className="text-xl font-bold text-foreground">End-to-End {title} Power Protection</h2>
        <p className="text-muted-foreground">
          From initial site assessment and load calculation to installation, commissioning, and
          ongoing maintenance, Powerforce delivers dependable continuity for {title.toLowerCase()}{" "}
          environments.
        </p>
        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Discuss Your Requirement <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </Page>
  );
}
