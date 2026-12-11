import { createFileRoute } from "@tanstack/react-router";
import logo from "../assets/powerforce-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Powerforce Energy Solution | UPS, Batteries & Power Solutions" },
      { name: "description", content: "Three decades of reliable UPS systems, batteries, stabilizers and power services across India." },
    ],
  }),
  component: Index,
});

const nav = ["About", "Products", "Solutions", "Services", "Dealers", "Manufacturing", "Gallery", "Blog"];
const products = ["Hitachi UPS", "Online UPS", "Offline UPS", "Industrial UPS", "SMF Batteries", "Tubular Batteries", "Lithium Batteries", "Servo Stabilizers", "Inverters", "Solar Inverters", "Isolation Transformers", "Power Conditioners", "Battery Racks", "Industrial Power Lines"];
const solutions = [["Home & Office", "Silent, dependable backup for homes and workplaces."], ["Business / Commercial", "Scalable power for shops, hospitals and offices."], ["Data Center / Industrial", "Mission-critical uptime for heavy loads."]];
const services = ["UPS Maintenance Contracts", "Battery Monitoring", "Remote Monitoring", "UPS Hire", "Relocation & Disposal", "Installation", "Power Audits", "24/7 Breakdown Support"];

function Section({ id, title, sub, children, muted }: { id: string; title: string; sub?: string; children: React.ReactNode; muted?: boolean }) {
  return (
    <section id={id} className={`scroll-mt-20 px-6 py-20 ${muted ? "bg-accent" : ""}`}>
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold">{title}</h2>
        {sub && <p className="mt-2 max-w-2xl text-muted-foreground">{sub}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

const card = "rounded-lg border bg-card p-6 shadow-sm";

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-3">
          <a href="#top"><img src={logo.url} alt="Powerforce Energy Solution" className="h-12 w-auto" /></a>
          <nav className="hidden gap-5 text-sm font-medium lg:flex">
            {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-primary">{n}</a>)}
          </nav>
          <a href="#quote" className="shrink-0 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Get a Quote</a>
        </div>
      </header>

      <section id="top" className="bg-foreground px-6 py-28 text-background">
        <div className="mx-auto max-w-6xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">30+ years of power expertise</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold leading-tight md:text-6xl">Uninterrupted power for homes, business and industry.</h1>
          <p className="mt-6 max-w-xl text-lg opacity-80">UPS systems, batteries, stabilizers and complete power quality services from Powerforce Energy Solution Pvt. Ltd.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#quote" className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground">Request a Quote</a>
            <a href="#products" className="rounded-md border border-background/40 px-6 py-3 font-semibold">View Products</a>
          </div>
          <div className="mt-16 grid max-w-2xl grid-cols-3 gap-6">
            {[["30+", "Years"], ["14", "Product lines"], ["24/7", "Support"]].map(([a, b]) => (
              <div key={b}><div className="text-3xl font-bold text-primary">{a}</div><div className="text-sm opacity-70">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      <Section id="about" title="About Powerforce" sub="Three decades of expertise delivering reliable power across India.">
        <div className="grid gap-6 md:grid-cols-3">
          {[["Our Mission", "Keep every critical load running with dependable, efficient power."], ["Milestones", "Thousands of installations across homes, businesses and industries."], ["Credentials", "Certified engineers, quality-assured products and trusted brand partners."]].map(([t, d]) => (
            <div key={t} className={card}><h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>
          ))}
        </div>
      </Section>

      <Section id="products" title="Products" sub="Our complete catalogue of power products." muted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <div key={p} className={card}><div className="mb-3 h-1 w-8 rounded bg-primary" /><h3 className="font-semibold">{p}</h3></div>)}
        </div>
      </Section>

      <Section id="solutions" title="Solutions">
        <div className="grid gap-6 md:grid-cols-3">
          {solutions.map(([t, d]) => <div key={t} className={card}><h3 className="text-lg font-semibold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></div>)}
        </div>
      </Section>

      <Section id="services" title="Support & Services" muted>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => <div key={s} className={card}><h3 className="font-semibold">{s}</h3></div>)}
        </div>
      </Section>

      <Section id="dealers" title="Dealer Network" sub="Find a partner near you, or become one.">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {["North India", "West India", "South India", "East India"].map((r) => <div key={r} className={card}><h3 className="font-semibold">{r}</h3><p className="mt-1 text-sm text-muted-foreground">Regional partners</p></div>)}
        </div>
      </Section>

      <Section id="manufacturing" title="Manufacturing" sub="Modern facilities, strict quality assurance and in-house engineering." muted>
        <div className="grid gap-6 md:grid-cols-3">
          {["Capabilities", "Quality Assurance", "Engineering"].map((t) => <div key={t} className={card}><h3 className="font-semibold">{t}</h3></div>)}
        </div>
      </Section>

      <Section id="gallery" title="Gallery" sub="Installations, projects, awards and deployments.">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-square rounded-lg bg-accent" />)}
        </div>
      </Section>

      <Section id="blog" title="Blog" muted>
        <div className="grid gap-6 md:grid-cols-3">
          {["How to choose the right UPS", "Extending battery life", "Why stabilizers matter"].map((t) => <article key={t} className={card}><p className="text-xs text-muted-foreground">Article</p><h3 className="mt-1 font-semibold">{t}</h3></article>)}
        </div>
      </Section>

      <Section id="quote" title="Get a Quote" sub="Tell us your power needs and our team will get back to you.">
        <form action="mailto:powerforce.ahd@gmail.com" method="post" encType="text/plain" className="grid max-w-2xl gap-4 sm:grid-cols-2">
          <input required name="name" placeholder="Name" className="rounded-md border bg-background px-3 py-2" />
          <input required name="phone" placeholder="Phone" className="rounded-md border bg-background px-3 py-2" />
          <input name="email" type="email" placeholder="Email" className="rounded-md border bg-background px-3 py-2 sm:col-span-2" />
          <select name="type" className="rounded-md border bg-background px-3 py-2 sm:col-span-2"><option>Industrial</option><option>Commercial</option><option>Custom</option></select>
          <textarea name="message" rows={4} placeholder="Your requirement" className="rounded-md border bg-background px-3 py-2 sm:col-span-2" />
          <button className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground sm:col-span-2">Send Request</button>
        </form>
      </Section>

      <footer className="bg-foreground px-6 py-10 text-sm text-background">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4">
          <div>© Powerforce Energy Solution Pvt. Ltd. · www.powerforceindia.com · powerforce.ahd@gmail.com</div>
          <div className="flex gap-4 opacity-80"><a href="#">Privacy Policy</a><a href="#">Terms & Conditions</a></div>
        </div>
      </footer>
    </div>
  );
}
