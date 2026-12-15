import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import {
  Page,
  card,
  company,
  processSteps,
  products,
  productDetails,
  productImages,
  services,
  serviceDetails,
  serviceImages,
  slugify,
} from "../components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Incorporated in 2012 in Ahmedabad, Gujarat, Powerforce Energy Solution Pvt. Ltd. provides UPS systems, batteries, voltage stabilizers, and electrical solutions.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Page
      title="About Powerforce"
      sub="Incorporated in 2012 in Ahmedabad, Gujarat — your partner for power-backup, power-quality, and electrical-infrastructure solutions."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <h2 className="text-2xl font-bold text-foreground">Who We Are</h2>
          <blockquote className="rounded-2xl border-l-4 border-primary bg-sky-50/70 px-5 py-3.5 text-sm italic text-foreground">
            &ldquo;Serve every customer with such integrity and technical excellence that every client
            becomes our advocate.&rdquo;
          </blockquote>
          <p className="leading-relaxed text-muted-foreground">
            Headquartered in Ahmedabad, Gujarat, {company.name} (incorporated in 2012) brings
            together over three decades of leadership experience in power electronics and
            electrical infrastructure. Under the leadership of Managing Director{" "}
            <strong className="text-foreground">Rajendra Kalariya</strong> and Director{" "}
            <strong className="text-foreground">Chandubhai Thumar</strong>, we have grown into one
            of Gujarat&apos;s most trusted distributors and engineering partners for industrial UPS
            systems, VRLA/tubular batteries, servo stabilizers, and turnkey electrical projects.
          </p>
          <p className="leading-relaxed text-muted-foreground">
            Backed by 32+ skilled professionals and a ready inventory of critical spares, we provide
            comprehensive coverage across Ahmedabad, Gandhinagar, Mehsana, Patan, Banaskantha,
            Sabarkantha, Anand, and across Gujarat.
          </p>
        </div>
        <div className={card}>
          <h3 className="font-semibold text-foreground">Company Highlights</h3>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Incorporated in 2012 in Ahmedabad, Gujarat</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>14+ power-backup &amp; conditioning product lines</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>End-to-end lifecycle support &amp; 24/7 breakdown response</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>Gujarat-wide &amp; pan-India service capability</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-14">
        <h2 className="text-2xl font-bold text-foreground">Our 4-Step Delivery Process</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          From initial site assessment to 24/7 lifecycle support.
        </p>

        <div className="relative mt-10 grid gap-8 md:grid-cols-2 md:gap-16">
          {/* Desktop flow arrows: 01 -> 02 (top), 02 -> 03 (right), 04 <- 03 (bottom) */}
          <svg
            viewBox="0 0 64 20"
            className="pointer-events-none absolute top-1/4 left-1/2 hidden h-5 w-14 -translate-x-1/2 -translate-y-1/2 text-primary/50 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 10h56m-8-7 8 7-8 7" />
          </svg>
          <svg
            viewBox="0 0 20 64"
            className="pointer-events-none absolute top-1/2 right-1/4 hidden h-14 w-5 translate-x-1/2 -translate-y-1/2 text-primary/50 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M10 2v56m-7-8 7 8 7-8" />
          </svg>
          <svg
            viewBox="0 0 64 20"
            className="pointer-events-none absolute bottom-1/4 left-1/2 hidden h-5 w-14 -translate-x-1/2 translate-y-1/2 text-primary/50 md:block"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M62 10H6m8-7-8 7 8 7" />
          </svg>

          {processSteps.map((s, idx) => {
            const orderClass =
              idx === 0
                ? "md:order-1"
                : idx === 1
                  ? "md:order-2"
                  : idx === 2
                    ? "md:order-4"
                    : "md:order-3";
            return (
              <div
                key={s.step}
                className={`${card} ${orderClass} flex items-start gap-4 p-7`}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-white text-sm font-bold text-primary shadow-sm">
                  {s.step}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Featured Products</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Reliable power-backup and conditioning equipment for every scale.
            </p>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">
            All Products →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((item) => {
            const slug = slugify(item);
            const img = productImages[slug] ?? "/products/online-ups.jpg";
            const summary =
              productDetails[slug]?.summary ??
              "Reliable power-backup and conditioning equipment from Powerforce.";
            return (
              <Link
                key={item}
                to="/products/$slug"
                params={{ slug }}
                className={`${card} flex flex-col justify-between p-5`}
              >
                <div>
                  <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <img src={img} alt={item} className="h-full w-full object-cover" />
                  </div>
                  <div className="font-semibold text-foreground">{item}</div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {summary}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Featured Services</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Lifecycle engineering, monitoring, and 24/7 breakdown support.
            </p>
          </div>
          <Link to="/services" className="text-sm font-medium text-primary hover:underline">
            All Services →
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.slice(0, 4).map((item) => {
            const slug = slugify(item);
            const img = serviceImages[slug] ?? "/services/ups-maintenance-contracts.jpg";
            const summary =
              serviceDetails[slug]?.summary ??
              "End-to-end UPS, battery, and power-infrastructure support from Powerforce.";
            return (
              <Link
                key={item}
                to="/services/$slug"
                params={{ slug }}
                className={`${card} flex flex-col justify-between p-5`}
              >
                <div>
                  <div className="mb-3 aspect-[4/3] w-full overflow-hidden rounded-xl bg-slate-50">
                    <img src={img} alt={item} className="h-full w-full object-cover" />
                  </div>
                  <div className="font-semibold text-foreground">{item}</div>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                    {summary}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

    </Page>
  );
}
