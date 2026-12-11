import { createFileRoute, Link } from "@tanstack/react-router";
import { nav, card } from "../components/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Powerforce Energy Solution | UPS, Batteries & Power Solutions" },
      { name: "description", content: "Three decades of reliable UPS systems, batteries, stabilizers and power services across India." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <section id="top" className="bg-foreground px-6 py-28 text-background">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">30+ years of power expertise</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Uninterrupted power for homes, business and industry.</h1>
          <p className="mt-6 max-w-xl text-lg opacity-80">UPS systems, batteries, stabilizers and complete power quality services from Powerforce Energy Solution Pvt. Ltd.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/quote" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">Request a Quote</Link>
            <Link to="/products" className="rounded-md border border-background/40 px-6 py-3 font-semibold">View Products</Link>
          </div>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6">
            {[["30+", "Years"], ["14", "Product lines"], ["24/7", "Support"]].map(([a, b]) => (
              <div key={b}><div className="text-3xl font-bold text-primary">{a}</div><div className="text-sm opacity-70">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold">Explore Powerforce</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {nav.map(([to, n]) => (
              <Link key={to} to={to} className={`${card} transition hover:border-primary`}>
                <div className="mb-3 h-1 w-8 rounded bg-primary" /><h3 className="font-semibold">{n}</h3>
                <p className="mt-1 text-sm text-primary">View page →</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
