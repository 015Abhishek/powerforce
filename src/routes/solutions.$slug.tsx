import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Page, card, slugify, solutions } from "../components/site";

const items: string[] = solutions.map((x) => x[0] ?? "");

export const Route = createFileRoute("/solutions/$slug")({
  loader: ({ params }) => {
    const title = items.find((i) => slugify(i) === params.slug);
    if (!title) throw notFound();
    return { title };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Powerforce Energy Solution` },
          { name: "description", content: `${loaderData.title} from Powerforce Energy Solution Pvt. Ltd.` },
          { property: "og:title", content: `${loaderData.title} | Powerforce Energy Solution` },
        ]
      : [{ title: "Not found | Powerforce" }, { name: "robots", content: "noindex" }],
  }),
  component: Detail,
  notFoundComponent: () => (
    <Page title="Page not found"><Link to="/solutions" className="text-primary">← Back</Link></Page>
  ),
  errorComponent: () => (
    <Page title="Something went wrong"><Link to="/solutions" className="text-primary">← Back</Link></Page>
  ),
});

function Detail() {
  const { title } = Route.useLoaderData();
  return (
    <Page title={title} sub="Solution · Powerforce Energy Solution Pvt. Ltd.">
      <div className="grid gap-8 md:grid-cols-[2fr_1fr]">
        <div className="space-y-4 text-muted-foreground">
          <div className="aspect-video rounded-lg bg-accent" />
          <p>Detailed information about {title} will appear here: overview, key features, specifications and applications.</p>
        </div>
        <aside className={card}>
          <h3 className="font-semibold">Interested in {title}?</h3>
          <p className="mt-2 text-sm text-muted-foreground">Our team will help you pick the right option.</p>
          <Link to="/quote" className="mt-4 inline-block rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Get a Quote</Link>
          <Link to="/solutions" className="mt-4 block text-sm text-primary">← All solutions</Link>
        </aside>
      </div>
    </Page>
  );
}
