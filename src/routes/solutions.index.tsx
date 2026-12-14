import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, solutions, slugify, card } from "../components/site";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions | Powerforce Energy Solution" },
      { name: "description", content: "Power solutions for every scale." },
      { property: "og:title", content: "Solutions | Powerforce Energy Solution" },
      { property: "og:description", content: "Power solutions for every scale." },
    ],
  }),
  component: SolutionsPage,
});

const solutionImages: Record<string, string> = {
  "home-office": "/solutions/home-office.jpg",
  "business-commercial": "/products/online-ups.jpg",
  "data-center-industrial": "/products/industrial-ups.jpg",
};

function SolutionsPage() {
  return (
    <Page title="Solutions" sub="Power solutions for every scale.">
      <div className="grid gap-6 md:grid-cols-3">
        {solutions.map(([title, desc]) => {
          const slug = slugify(title);
          const img = solutionImages[slug] ?? "/products/online-ups.jpg";
          return (
            <Link
              key={title}
              to="/solutions/$slug"
              params={{ slug }}
              className={`${card} animate-fade-up flex flex-col justify-between`}
            >
              <div>
                <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                  <img src={img} alt={title} className="h-full w-full object-cover" />
                </div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{desc}</p>
              </div>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </p>
            </Link>
          );
        })}
      </div>
    </Page>
  );
}
