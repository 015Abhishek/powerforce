import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import logo from "../assets/powerforce-logo.png.asset.json";

export const nav = [
  ["/about", "About"], ["/products", "Products"], ["/solutions", "Solutions"], ["/services", "Services"],
  ["/dealers", "Dealers"], ["/manufacturing", "Manufacturing"], ["/gallery", "Gallery"], ["/blog", "Blog"],
] as const;
export const products = ["Hitachi UPS", "Online UPS", "Offline UPS", "Industrial UPS", "SMF Batteries", "Tubular Batteries", "Lithium Batteries", "Servo Stabilizers", "Inverters", "Solar Inverters", "Isolation Transformers", "Power Conditioners", "Battery Racks", "Industrial Power Lines"];
export const solutions = [["Home & Office", "Silent, dependable backup for homes and workplaces."], ["Business / Commercial", "Scalable power for shops, hospitals and offices."], ["Data Center / Industrial", "Mission-critical uptime for heavy loads."]];
export const services = ["UPS Maintenance Contracts", "Battery Monitoring", "Remote Monitoring", "UPS Hire", "Relocation & Disposal", "Installation", "Power Audits", "24/7 Breakdown Support"];
export const dealers = ["North India", "West India", "South India", "East India"];
export const posts = ["How to choose the right UPS", "Extending battery life", "Why stabilizers matter"];
export const slugify = (t: string) => t.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
export const card = "rounded-lg border bg-card p-6 shadow-sm";

export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
        <Link to="/"><img src={logo.url} alt="Powerforce Energy Solution" className="h-12 w-auto" /></Link>
        <nav className="hidden gap-5 text-sm font-medium lg:flex">
          {nav.map(([to, n]) => <Link key={to} to={to} className="hover:text-primary" activeProps={{ className: "text-primary" }}>{n}</Link>)}
        </nav>
        <Link to="/quote" className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Get a Quote</Link>
      </div>
      <nav className="flex gap-4 overflow-x-auto px-6 pb-3 text-sm font-medium lg:hidden">
        {nav.map(([to, n]) => <Link key={to} to={to} className="shrink-0" activeProps={{ className: "text-primary" }}>{n}</Link>)}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-foreground px-6 py-10 text-sm text-background">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4">
        <div>© Powerforce Energy Solution Pvt. Ltd. · www.powerforceindia.com · powerforce.ahd@gmail.com</div>
        <div className="flex gap-4 opacity-80"><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
      </div>
    </footer>
  );
}

export function Page({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <>
      <section className="bg-foreground px-6 py-16 text-background">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-bold">{title}</h1>
          {sub && <p className="mt-3 max-w-2xl opacity-80">{sub}</p>}
        </div>
      </section>
      <section className="px-6 py-16"><div className="mx-auto max-w-6xl">{children}</div></section>
    </>
  );
}

export function Grid({ items, cols = "sm:grid-cols-2 lg:grid-cols-4", to }: { items: (string | string[])[]; cols?: string; to?: string }) {
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map((it) => {
        const [t, d] = Array.isArray(it) ? it : [it];
        const inner = <><div className="mb-3 h-1 w-8 rounded bg-primary" /><h3 className="font-semibold">{t}</h3>{d && <p className="mt-2 text-sm text-muted-foreground">{d}</p>}{to && <p className="mt-2 text-sm text-primary">Learn more →</p>}</>;
        return to
          ? <Link key={t} to={to as "/products/$slug"} params={{ slug: slugify(t ?? "") }} className={`${card} transition hover:border-primary`}>{inner}</Link>
          : <div key={t} className={card}>{inner}</div>;
      })}
    </div>
  );
}
