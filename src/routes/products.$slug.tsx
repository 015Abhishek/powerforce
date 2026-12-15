import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Page, card, productDetails, productImages, products, slugify } from "../components/site";
import { ReviewsCarousel } from "./index";
import { productSpecs } from "../lib/product-specs";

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
    <Page title={title}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-muted-foreground">
          <Link to="/" className="hover:text-primary hover:underline">Home</Link>
          {" / "}
          <Link to="/products" className="hover:text-primary hover:underline">Products</Link>
          {" / "}
          <span className="font-medium text-foreground">{title}</span>
        </div>
        <Link
          to="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all products
        </Link>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-3">
        <div className={`${card} space-y-5 lg:col-span-2`}>
          <div className="h-72 w-full overflow-hidden rounded-xl bg-gradient-to-b from-[#d6dadb] via-[#e2e5e7] to-[#eceeef] md:h-80">
            <img
              src={image}
              alt={title}
              className="mx-auto h-full w-auto object-contain [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
            />
          </div>
          <h2 className="text-2xl font-bold text-foreground">Overview &amp; Applications</h2>
          <p className="leading-relaxed text-muted-foreground">
            {detail?.summary ??
              `Powerforce supplies and supports ${title} configured to match your site's load profile and backup duration.`}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Every unit is backed by our Ahmedabad engineering team for accurate kVA/Ah sizing,
            site installation, load-bank commissioning, and 24/7 AMC support across Gujarat and India.
          </p>
          {detail?.applications && (
            <div>
              <h3 className="font-semibold text-foreground">Ideal Applications</h3>
              <p className="mt-1 text-sm text-muted-foreground">{detail.applications}</p>
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className={`${card} bg-emerald-50/50`}>
            <h3 className="text-lg font-bold text-foreground">Get a {title} quote</h3>
            <p className="mt-1 text-xs text-muted-foreground">We will call you back.</p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = "/quote";
              }}
              className="mt-4 space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Your Name"
                className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <input
                type="tel"
                required
                placeholder="Phone Number"
                className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <input
                type="text"
                placeholder="Model or capacity needed (kVA / Ah)"
                className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <input
                type="text"
                placeholder="Quantity"
                className="w-full rounded-lg border bg-white px-3 py-2 text-sm outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                Request a call back <ArrowRight className="h-4 w-4" />
              </button>
            </form>
          </div>

          {detail?.highlights && (
            <div className={card}>
              <h3 className="text-lg font-bold text-foreground">Key Highlights</h3>
              <ul className="mt-3 space-y-2.5 text-sm text-muted-foreground">
                {detail.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Product Angles / Views */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {["Front View", "Rear Panel", "Model & Display", "Site Installation"].map((view) => (
          <div key={view} className="overflow-hidden rounded-xl border bg-white p-3 shadow-sm">
            <div className="h-32 w-full overflow-hidden rounded-lg bg-gradient-to-b from-[#d6dadb] via-[#e2e5e7] to-[#eceeef]">
              <img
                src={image}
                alt={`${title} - ${view}`}
                className="mx-auto h-full w-auto object-contain [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
              />
            </div>
            <div className="mt-2 text-center text-xs font-medium text-muted-foreground">{view}</div>
          </div>
        ))}
      </div>

      {/* Models We Supply */}
      {productSpecs[slug] && (
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-foreground">{title} models we supply</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Available capacities and configurations engineered for your site.
          </p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productSpecs[slug].columns.slice(1, 4).map((modelCol) => (
              <div key={modelCol} className={`${card} flex flex-col justify-between p-5`}>
                <div>
                  <div className="mb-3 h-28 w-full overflow-hidden rounded-lg bg-gradient-to-b from-[#d6dadb] via-[#e2e5e7] to-[#eceeef]">
                    <img
                      src={image}
                      alt={`${title} ${modelCol}`}
                      className="mx-auto h-full w-auto object-contain [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
                    />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {modelCol}
                  </div>
                  <h3 className="mt-1 font-bold text-foreground">
                    {title} — {modelCol}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {detail?.applications ?? "Commercial & industrial power protection."}
                  </p>
                </div>
                <Link
                  to="/quote"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                >
                  Request price <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full-Width Specification Table */}
      {productSpecs[slug] && (
        <div className="mt-10">
          <h2 className="mb-4 text-2xl font-bold text-foreground">Specification</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-900 bg-white shadow-sm">
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead className="bg-slate-100 text-foreground">
                <tr>
                  <th className="border-b border-r bg-primary px-4 py-3 text-center text-[11px] font-bold uppercase tracking-wider text-primary-foreground">
                    Category
                  </th>
                  {productSpecs[slug].columns.map((col, cIdx) => (
                    <th
                      key={col}
                      className={`border-b border-slate-900 px-4 py-3 font-semibold whitespace-nowrap ${cIdx > 0 ? "border-l text-center" : ""}`}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-900">
                {(() => {
                  const rows = productSpecs[slug].rows;
                  const cats = rows.map((r) => r[0]?.split(" ")[0] ?? "");
                  return rows.map((row, rIdx) => {
                    const param = row[0];
                    const cat = cats[rIdx];
                    const isFirstInGroup = rIdx === 0 || cats[rIdx - 1] !== cat;
                    let rowSpan = 1;
                    if (isFirstInGroup) {
                      while (rIdx + rowSpan < cats.length && cats[rIdx + rowSpan] === cat) {
                        rowSpan += 1;
                      }
                    }

                    const values = row.slice(1);
                    const merged: { val: string; span: number }[] = [];
                    for (const v of values) {
                      const last = merged[merged.length - 1];
                      if (last && last.val === v) {
                        last.span += 1;
                      } else {
                        merged.push({ val: v, span: 1 });
                      }
                    }
                    return (
                      <tr key={param} className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/70"}>
                        {isFirstInGroup && (
                          <td
                            rowSpan={rowSpan}
                            className="border-r border-b border-white/60 bg-primary/90 px-3 py-2.5 text-center align-middle text-[10px] font-bold uppercase tracking-wider text-primary-foreground"
                          >
                            {cat}
                          </td>
                        )}
                        <td className="px-4 py-2.5 font-medium text-foreground whitespace-nowrap">
                          {param}
                        </td>
                        {merged.map((m, idx) => (
                          <td
                            key={`${param}-${idx}`}
                            colSpan={m.span}
                            className="border-l border-slate-900 px-4 py-2.5 text-center text-muted-foreground"
                          >
                            {m.val}
                          </td>
                        ))}
                      </tr>
                    );
                  });
                })()}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 4-Step Selection Guide */}
      <div className="mt-12 rounded-2xl border bg-slate-50/70 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-foreground">Which {title} do I need?</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["1", "List your equipment", "Note every critical device or machine that needs protection."],
            ["2", "Add up the load", "Total the running watts or kVA with 20–30% headroom."],
            ["3", "Choose backup time", "Decide how many minutes or hours of runtime you need."],
            ["4", "Send it to us", "Our engineers confirm the right model, battery bank, and price."],
          ].map(([num, stepTitle, stepDesc]) => (
            <div key={num}>
              <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                {num}
              </div>
              <h3 className="font-semibold text-foreground">{stepTitle}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{stepDesc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Where It Is Used */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-foreground">Where {title} is used</h2>
        <div className="mt-5 grid gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
          {[
            "Offices & IT",
            "Server Rooms",
            "Factories",
            "Healthcare",
            "Banks",
            "Data Centres",
          ].map((place) => (
            <div
              key={place}
              className="rounded-xl border bg-white px-4 py-4 text-center text-sm font-medium text-foreground shadow-sm"
            >
              {place}
            </div>
          ))}
        </div>
      </div>

      {/* Technical Datasheet & Consultation Banner */}
      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary px-6 py-7 text-primary-foreground md:px-8">
        <div>
          <h3 className="text-xl font-bold">Want the full technical details?</h3>
          <p className="mt-1 text-sm text-primary-foreground/85">
            Get the complete {title} datasheet, sizing guide, and pricing from our engineering desk.
          </p>
        </div>
        <Link
          to="/quote"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-primary shadow-sm"
        >
          Request Datasheet &amp; Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {/* Support for Your Product */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-foreground">Support for your {title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">Related services and lifecycle support</p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ["installation", "UPS Installation", "Setup, cabling, and commissioning"],
            ["ups-maintenance-contracts", "UPS AMC", "Preventive & comprehensive maintenance"],
            ["battery-monitoring", "Battery Monitoring", "Impedance & cell-health checks"],
            ["power-audits", "Power Audits", "Harmonic & load-profile diagnostics"],
            ["ups-hire", "UPS Hire", "1–500 kVA temporary backup rental"],
            ["24-7-breakdown-support", "24/7 Breakdown Support", "Rapid on-site engineer dispatch"],
          ].map(([sSlug, sTitle, sDesc]) => (
            <Link
              key={sSlug}
              to="/services/$slug"
              params={{ slug: sSlug }}
              className={`${card} block p-5`}
            >
              <div className="font-semibold text-foreground">{sTitle}</div>
              <div className="mt-1 text-sm text-muted-foreground">{sDesc}</div>
            </Link>
          ))}
        </div>
      </div>

      {/* Customer Testimonial */}
      <div className="mt-12 overflow-hidden rounded-2xl border">
        <ReviewsCarousel title="Customer who chose us" />
      </div>

      {/* Product FAQs */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-foreground">Questions about {title}</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {[
            [
              `Which ${title} capacity is right for my site?`,
              "It depends on your connected load and required backup time. Share your equipment list and our engineers will size it accurately.",
            ],
            [
              "Do you handle installation and commissioning?",
              "Yes. Our field team delivers, installs, cables, and load-tests the system across Gujarat and India.",
            ],
            [
              "Do you offer an Annual Maintenance Contract (AMC)?",
              "Yes. We provide preventive and comprehensive AMC plans with 24/7 breakdown support.",
            ],
            [
              "Can I get a site survey before ordering?",
              "Yes, our Ahmedabad engineering desk arranges on-site load and earthing studies before final sizing.",
            ],
          ].map(([q, a]) => (
            <div key={q} className={`${card} p-5`}>
              <h3 className="font-semibold text-foreground">{q}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </div>
          ))}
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
                    <div className="h-36 w-full overflow-hidden rounded-xl bg-gradient-to-b from-[#d6dadb] via-[#e2e5e7] to-[#eceeef]">
                      <img
                        src={pImg}
                        alt={p}
                        loading="lazy"
                        className="mx-auto h-full w-auto object-contain [mask-image:linear-gradient(to_right,transparent,black_18%,black_82%,transparent)]"
                      />
                    </div>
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
