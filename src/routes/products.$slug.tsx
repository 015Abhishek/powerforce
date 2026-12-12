import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Page, card, productDetails, productImages, products, slugify } from "../components/site";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const title =
      products.find((p) => slugify(p) === params.slug) ?? "Product Details";
    return {
      meta: [{ title: `${title} | Powerforce Energy Solution` }],
    };
  },
  component: ProductDetailPage,
});

function ProductDetailPage() {
  const { slug } = Route.useParams();
  const title = products.find((p) => slugify(p) === slug) ?? slug.replace(/-/g, " ");
  const detail = productDetails[slug];
  const image = productImages[slug] ?? "/products/online-ups.jpg";

  return (
    <Page
      title={title}
      sub={detail?.summary ?? "Engineered power protection and backup solutions from Powerforce."}
    >
      <div className="mb-6">
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all products
        </Link>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-3">
        <div className={`${card} space-y-5 lg:col-span-2`}>
          <img
            src={image}
            alt={title}
            className="h-72 w-full rounded-xl bg-slate-100 object-contain p-2 md:h-80"
          />
          <h2 className="text-2xl font-bold text-foreground">Overview &amp; Applications</h2>
          <p className="leading-relaxed text-muted-foreground">
            {detail?.summary ??
              `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`}
          </p>
          {detail?.applications && (
            <div>
              <h3 className="font-semibold text-foreground">Ideal Applications</h3>
              <p className="mt-1 text-sm text-muted-foreground">{detail.applications}</p>
            </div>
          )}
          {detail?.highlights && (
            <div>
              <h3 className="font-semibold text-foreground">Key Highlights</h3>
              <ul className="mt-2 space-y-2 text-sm text-muted-foreground">
                {detail.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className={`${card} flex flex-col justify-between bg-emerald-50/50`}>
          <div>
            <h3 className="text-lg font-bold text-foreground">Need sizing or pricing?</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Share your kVA load and backup time requirements. Our engineers will recommend the
              right {title} configuration.
            </p>
          </div>
          <Link
            to="/quote"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Request Quote <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Related Products</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products
            .filter((p) => slugify(p) !== slug)
            .slice(0, 4)
            .map((p) => {
              const pSlug = slugify(p);
              const pImg = productImages[pSlug] ?? "/products/online-ups.jpg";
              const pCat = productDetails[pSlug]?.category ?? "Power Equipment";
              return (
                <Link
                  key={p}
                  to="/products/$slug"
                  params={{ slug: pSlug }}
                  className={`${card} flex flex-col justify-between p-4`}
                >
                  <div>
                    <img
                      src={pImg}
                      alt={p}
                      loading="lazy"
                      className="h-36 w-full rounded-xl bg-slate-100 object-contain p-2"
                    />
                    <h3 className="mt-3 font-semibold text-foreground">{p}</h3>
                  </div>
                  <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                    View product <ArrowRight className="h-3.5 w-3.5" />
                  </p>
                </Link>
              );
            })}
        </div>
      </div>
    </Page>
  );
}
