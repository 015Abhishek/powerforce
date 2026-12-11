import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Page, card, posts, slugify } from "../components/site";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const title = posts.find((p) => slugify(p) === params.slug) ?? "Article";
    return {
      meta: [
        { title: `${title} | Powerforce Energy Solution` },
        { name: "description", content: "Technical insights on UPS systems, batteries, and power quality." },
      ],
    };
  },
  component: BlogDetailPage,
});

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const title = posts.find((p) => slugify(p) === slug) ?? slug.replace(/-/g, " ");

  return (
    <Page title={title} sub="Technical insights on UPS systems, batteries, and power quality.">
      <div className="mb-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all articles
        </Link>
      </div>
      <article className={`${card} max-w-3xl space-y-4`}>
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
          alt={title}
          className="h-64 w-full rounded-xl object-cover"
        />
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>
        <p className="leading-relaxed text-muted-foreground">
          Selecting and maintaining the right power-protection equipment—whether online UPS,
          industrial batteries, or servo voltage stabilizers—directly impacts equipment lifespan
          and uptime. Contact our Ahmedabad engineering team for site-specific sizing guidance.
        </p>
      </article>
    </Page>
  );
}
