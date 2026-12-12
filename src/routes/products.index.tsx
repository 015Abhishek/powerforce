import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Page, products, productImages, slugify, card } from "../components/site";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products | Powerforce Energy Solution" },
      { name: "description", content: "Our complete catalogue of power products." },
      { property: "og:title", content: "Products | Powerforce Energy Solution" },
      { property: "og:description", content: "Our complete catalogue of power products." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <Page title="Products" sub="Our complete catalogue of power products.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => {
          const slug = slugify(p);
          const img = productImages[slug] ?? "/products/online-ups.jpg";
          return (
            <Link
              key={p}
              to="/products/$slug"
              params={{ slug }}
              className={`${card} animate-fade-up flex flex-col`}
            >
              <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                <img
                  src={img}
                  alt={p}
                  className="h-full w-full object-contain p-2"
                />
              </div>
              <h3 className="font-semibold text-foreground">{p}</h3>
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
