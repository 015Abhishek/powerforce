import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, posts, slugify, card } from "../components/site";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog | Powerforce Energy Solution" },
      { name: "description", content: "Technical articles and company updates." },
      { property: "og:title", content: "Blog | Powerforce Energy Solution" },
      { property: "og:description", content: "Technical articles and company updates." },
    ],
  }),
  component: BlogPage,
});

const postImages: Record<string, string> = {
  "how-to-choose-the-right-ups": "/blog/choose-right-ups.jpg",
  "extending-battery-life": "/blog/extending-battery-life.jpg",
  "why-stabilizers-matter": "/products/servo-stabilizers.jpg",
};

function BlogPage() {
  return (
    <Page title="Blog" sub="Technical articles and company updates.">
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p) => {
          const slug = slugify(p);
          const img = postImages[slug] ?? "/products/online-ups.jpg";
          return (
            <Link
              key={p}
              to="/blog/$slug"
              params={{ slug }}
              className={`${card} animate-fade-up flex flex-col justify-between`}
            >
              <div>
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                  <img src={img} alt={p} className="h-full w-full object-cover" />
                </div>
                <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Article
                </div>
                <h3 className="mt-1 font-semibold text-foreground">{p}</h3>
              </div>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read article <ArrowRight className="h-3.5 w-3.5" />
              </p>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
