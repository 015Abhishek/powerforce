import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Phone, Mail, MapPin, ArrowRight, Search, X, ChevronDown } from "lucide-react";

export const nav = [
  ["/about", "About"],
  ["/products", "Products"],
  ["/solutions", "Solutions"],
  ["/services", "Services"],
  ["/dealers", "Dealers"],
  ["/manufacturing", "Manufacturing"],
  ["/gallery", "Gallery"],
  ["/blog", "Blog"],
] as const;

export const company = {
  name: "Powerforce Energy Solution Pvt. Ltd.",
  shortName: "Powerforce",
  incorporated: "2012",
  domain: "www.powerforceindia.com",
  email: "powerforce.ahd@gmail.com",
  phones: ["+91 98258 37732", "+91 98254 14061"],
  address:
    "Block No. 4/40, Ground Floor, Gayatri Apartment, Opp. Ghatlodia Police Station, Ahmedabad – 380061, Gujarat, India",
};

export const brands = [
  "Hitachi / Hitachi Hi-Rel",
  "APC",
  "Schneider Electric",
  "Vertiv",
  "Exide",
  "Delta",
  "Comtech",
  "Genus",
  "Luminous",
];

export const processSteps = [
  {
    step: "01",
    title: "Assess",
    desc: "On-site load study, power-quality audit, and requirement analysis.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Custom-engineered UPS, battery, and stabilizer configuration.",
  },
  {
    step: "03",
    title: "Install",
    desc: "Equipment dispatch, commissioning, and integrated system testing.",
  },
  {
    step: "04",
    title: "Support",
    desc: "AMC maintenance, remote/battery monitoring, rental, and 24/7 response.",
  },
];

export const products = [
  "Hitachi UPS",
  "Online UPS",
  "Offline UPS",
  "Industrial UPS",
  "SMF Batteries",
  "Tubular Batteries",
  "Lithium Batteries",
  "Servo Stabilizers",
  "Inverters",
  "Solar Inverters",
  "Isolation Transformers",
  "Power Conditioners",
  "Battery Racks",
  "Industrial Power Lines",
];

export const productDetails: Record<
  string,
  { category: string; summary: string; applications: string; highlights: string[] }
> = {
  "hitachi-ups": {
    category: "UPS Systems",
    summary: "High-reliability Hitachi / Hitachi Hi-Rel UPS systems for mission-critical commercial and industrial loads.",
    applications: "Data centres, hospitals, manufacturing plants, and enterprise IT.",
    highlights: ["True online double-conversion", "High efficiency & low THD", "Scalable backup configurations"],
  },
  "online-ups": {
    category: "UPS Systems",
    summary: "Continuous double-conversion online UPS protecting sensitive servers, medical labs, and networks from all power disturbances.",
    applications: "Servers, network closets, diagnostic labs, and POS networks.",
    highlights: ["Zero transfer time", "Pure sine wave output", "Wide input voltage window"],
  },
  "offline-ups": {
    category: "UPS Systems",
    summary: "Compact, cost-effective backup power for desktops, workstations, and home-office electronics.",
    applications: "Home offices, desktop PCs, routers, and small retail.",
    highlights: ["Compact footprint", "Fast switchover", "Built-in surge protection"],
  },
  "industrial-ups": {
    category: "UPS Systems",
    summary: "Ruggedized three-phase industrial UPS engineered for harsh factory environments and heavy inductive loads.",
    applications: "CNC machinery, process plants, switchyards, and automation lines.",
    highlights: ["Galvanic isolation", "High overload capacity", "Custom battery bank sizing"],
  },
  "smf-batteries": {
    category: "Energy Storage",
    summary: "Sealed Maintenance-Free (SMF/VRLA) batteries from leading brands including Exide, Hitachi, and Vertiv.",
    applications: "UPS systems, telecom racks, and emergency lighting.",
    highlights: ["Zero water top-up", "Spill-proof VRLA design", "Long float-service life"],
  },
  "tubular-batteries": {
    category: "Energy Storage",
    summary: "Deep-cycle tubular batteries built for extended backup during frequent and prolonged power cuts.",
    applications: "Home inverters, commercial offices, and rural/semi-urban sites.",
    highlights: ["Deep-discharge recovery", "High cyclic life", "Heavy-duty tubular plates"],
  },
  "lithium-batteries": {
    category: "Energy Storage",
    summary: "High-density lithium-ion battery packs offering fast recharge, compact footprint, and smart BMS monitoring.",
    applications: "Modern data centres, edge IT, and space-constrained installations.",
    highlights: ["Fast charging", "Integrated BMS", "Longer cycle life vs. lead-acid"],
  },
  "servo-stabilizers": {
    category: "Power Conditioning",
    summary: "Precision servo-controlled voltage stabilizers protecting sensitive machinery and electronics from sags and surges.",
    applications: "Industrial machinery, medical imaging, commercial buildings.",
    highlights: ["±1% output regulation", "Air & oil-cooled options", "Over/under-voltage cutoff"],
  },
  inverters: {
    category: "Backup Power",
    summary: "Dependable home and office inverters (including Genus and Luminous lines) for uninterrupted daily operations.",
    applications: "Homes, clinics, retail shops, and small offices.",
    highlights: ["Pure sine wave", "Smart battery charging", "Quiet operation"],
  },
  "solar-inverters": {
    category: "Backup Power",
    summary: "Hybrid and solar-ready inverter systems designed to pair clean solar generation with reliable battery storage.",
    applications: "Homes, commercial rooftops, and off-grid backup.",
    highlights: ["MPPT solar charging", "Grid + battery priority", "Reduced electricity bills"],
  },
  "isolation-transformers": {
    category: "Power Conditioning",
    summary: "Ultra-isolation transformers that eliminate common-mode noise, spikes, and ground loops.",
    applications: "CNC machines, medical equipment, and precision instrumentation.",
    highlights: ["High noise attenuation", "Electrostatic shielding", "Copper-wound reliability"],
  },
  "power-conditioners": {
    category: "Power Conditioning",
    summary: "Integrated power conditioning units combining voltage regulation, surge suppression, and filtering.",
    applications: "Sensitive lab instruments, audio-visual setups, and IT loads.",
    highlights: ["Clean regulated output", "Transient suppression", "Continuous load protection"],
  },
  "battery-racks": {
    category: "Infrastructure",
    summary: "Heavy-duty powder-coated battery racks and cabinets engineered for safe, ventilated multi-string installations.",
    applications: "Data centres, UPS rooms, and industrial battery banks.",
    highlights: ["Modular multi-tier frames", "Acid-resistant finish", "Easy maintenance access"],
  },
  "industrial-power-lines": {
    category: "Electrical Infrastructure",
    summary: "LV/ELV/HT electrical distribution, switchyard installations, and instrumentation/MEP contracting.",
    applications: "Factories, commercial campuses, and infrastructure projects.",
    highlights: ["Turnkey MEP execution", "BMS & SCADA integration", "Safety-compliant testing"],
  },
};

export const solutions = [
  ["Home & Office", "Silent, dependable backup for homes, routers, computers, and workplaces."],
  ["Business / Commercial", "Scalable power protection for shops, hospitals, labs, banks, and offices."],
  ["Data Center / Industrial", "Mission-critical uptime, heavy-load UPS, and electrical infrastructure."],
] as const;

export const services = [
  "UPS Maintenance Contracts",
  "Battery Monitoring",
  "Remote Monitoring",
  "UPS Hire",
  "Relocation & Disposal",
  "Installation",
  "Power Audits",
  "24/7 Breakdown Support",
];

export const dealers = ["North India", "West India", "South India", "East India"];

export const posts = [
  "How to choose the right UPS",
  "Extending battery life",
  "Why stabilizers matter",
];

export const slugify = (t: string) =>
  t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

export const card = "rounded-2xl border border-border/80 bg-card p-6 shadow-sm";

export function BrandLogo() {
  return (
    <img
      src="/powerforce-logo.png"
      alt="Powerforce Energy Solution Pvt. Ltd."
      className="h-11 w-auto object-contain"
    />
  );
}

export function Header() {
  const [visible, setVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const lastY = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const submenus: Record<string, { label: string; to: string; slug: string }[]> = {
    "/products": products.map((p) => ({ label: p, to: "/products/$slug", slug: slugify(p) })),
    "/solutions": solutions.map(([t]) => ({ label: t, to: "/solutions/$slug", slug: slugify(t) })),
    "/services": services.map((s) => ({ label: s, to: "/services/$slug", slug: slugify(s) })),
    "/dealers": dealers.map((d) => ({ label: d, to: "/dealers/$slug", slug: slugify(d) })),
    "/blog": posts.map((p) => ({ label: p, to: "/blog/$slug", slug: slugify(p) })),
  };

  const matches = query.trim()
    ? products.filter((p) => p.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 6)
    : [];

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 40) {
        setVisible(true);
      } else if (y > lastY.current + 4) {
        setVisible(false);
      } else if (y < lastY.current - 4) {
        setVisible(true);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 bg-transparent transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3.5">
        <Link
          to="/"
          aria-label="Powerforce Home"
          className={`shrink-0 transition-all duration-300 ${
            scrolled
              ? "rounded-full bg-white/45 px-4 py-1.5 shadow-sm ring-1 ring-slate-900/10 backdrop-blur-lg"
              : "bg-transparent px-0 py-1.5"
          }`}
        >
          <BrandLogo />
        </Link>

        {/* Center pill nav with dot separators + dropdowns */}
        <nav className="hidden items-center gap-3 rounded-full bg-white/95 px-7 py-3 text-[15px] font-medium text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md lg:flex">
          {nav.map(([to, n], idx) => {
            const items = submenus[to];
            const isOpen = openMenu === to;
            return (
              <div key={to} className="relative flex items-center gap-3">
                {idx > 0 && <span className="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true" />}
                {items ? (
                  <button
                    type="button"
                    onClick={() => setOpenMenu(isOpen ? null : to)}
                    className="inline-flex items-center gap-1 whitespace-nowrap text-slate-800"
                  >
                    <span>{n}</span>
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link
                    to={to}
                    onClick={() => setOpenMenu(null)}
                    className="whitespace-nowrap text-slate-800"
                    activeProps={{ className: "font-semibold text-primary" }}
                  >
                    {n}
                  </Link>
                )}
                {items && isOpen && (
                  <div className="absolute top-full left-0 z-40 mt-4 max-h-80 w-60 overflow-y-auto rounded-2xl border bg-white/95 py-2 shadow-lg backdrop-blur-md">
                    <Link
                      to={to}
                      onClick={() => setOpenMenu(null)}
                      className="block border-b px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary"
                    >
                      All {n} →
                    </Link>
                    {items.map((item) => (
                      <Link
                        key={item.slug}
                        to={item.to as "/products/$slug"}
                        params={{ slug: item.slug }}
                        onClick={() => setOpenMenu(null)}
                        className="block px-4 py-2 text-sm text-slate-700"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right actions: expandable search + pill CTA */}
        <div className="relative flex shrink-0 items-center gap-3">
          {searchOpen ? (
            <div className="relative">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const first = matches[0];
                  if (first) {
                    navigate({ to: "/products/$slug", params: { slug: slugify(first) } });
                    setSearchOpen(false);
                    setQuery("");
                  }
                }}
                className="flex items-center gap-2 rounded-full bg-white/95 px-4 py-3 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md"
              >
                <Search className="h-4.5 w-4.5 shrink-0 text-slate-500" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-32 bg-transparent text-[15px] leading-none text-slate-800 outline-none placeholder:text-slate-400 sm:w-44"
                />
                <button
                  type="button"
                  aria-label="Close search"
                  onClick={() => {
                    setSearchOpen(false);
                    setQuery("");
                  }}
                  className="text-slate-400 hover:text-slate-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </form>
              {matches.length > 0 && (
                <div className="absolute right-0 mt-2 w-full min-w-56 overflow-hidden rounded-2xl border bg-white/95 py-1.5 shadow-lg backdrop-blur-md">
                  {matches.map((p) => (
                    <Link
                      key={p}
                      to="/products/$slug"
                      params={{ slug: slugify(p) }}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="block px-4 py-2 text-sm text-slate-700 hover:bg-sky-50 hover:text-primary"
                    >
                      {p}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md"
            >
              <Search className="h-4.5 w-4.5" />
            </button>
          )}
          <Link
            to="/quote"
            className="inline-flex items-center gap-2.5 rounded-full bg-white/95 py-2 pr-5 pl-2 text-[15px] font-semibold text-primary shadow-md ring-1 ring-primary/25 backdrop-blur-md"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Get a Quote</span>
          </Link>
        </div>
      </div>

      {/* Mobile horizontal pill nav */}
      <nav className="flex gap-2 overflow-x-auto px-6 pb-3 text-sm font-medium text-slate-700 lg:hidden">
        {nav.map(([to, n]) => (
          <Link
            key={to}
            to={to}
            className="shrink-0 rounded-full bg-slate-100/90 px-3.5 py-1.5"
            activeProps={{ className: "bg-sky-50 font-semibold text-primary" }}
          >
            {n}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-gradient-to-b from-slate-900 to-slate-950 px-6 py-14 text-sm text-slate-200">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <div className="text-base font-bold text-white">{company.name}</div>
          <p className="mt-3 leading-relaxed text-slate-300">
            Power-backup, power-quality, and electrical-infrastructure solutions for residential,
            commercial, industrial, and data-centre environments.
          </p>
        </div>
        <div className="space-y-2.5 text-slate-300">
          <div className="font-semibold text-white">Contact Us</div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
            <span>{company.address}</span>
          </div>
          <div className="flex items-center gap-2">
            <Phone className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{company.phones.join(" · ")}</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 shrink-0 text-sky-400" />
            <span>{company.email}</span>
          </div>
        </div>
        <div className="space-y-2.5">
          <div className="font-semibold text-white">Quick Links</div>
          <div className="grid grid-cols-2 gap-2 text-slate-300">
            <Link to="/about" className="hover:text-white">About</Link>
            <Link to="/products" className="hover:text-white">Products</Link>
            <Link to="/solutions" className="hover:text-white">Solutions</Link>
            <Link to="/services" className="hover:text-white">Services</Link>
            <Link to="/dealers" className="hover:text-white">Dealers</Link>
            <Link to="/quote" className="hover:text-white">Get a Quote</Link>
            <Link to="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
        <div>© {new Date().getFullYear()} {company.name} · {company.domain}</div>
        <div>Incorporated {company.incorporated} · Ahmedabad, Gujarat, India</div>
      </div>
    </footer>
  );
}

export function Page({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <>
      <section className="border-b bg-gradient-to-br from-sky-50 via-blue-50/40 to-white px-6 pt-28 pb-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl">{title}</h1>
          {sub && <p className="mt-3 max-w-2xl text-base text-muted-foreground md:text-lg">{sub}</p>}
        </div>
      </section>
      <section className="px-6 py-14">
        <div className="mx-auto max-w-6xl">{children}</div>
      </section>
    </>
  );
}

export function Grid({
  items,
  cols = "sm:grid-cols-2 lg:grid-cols-4",
  to,
}: {
  items: readonly (string | readonly string[])[];
  cols?: string;
  to?: string;
}) {
  return (
    <div className={`grid gap-4 ${cols}`}>
      {items.map((it) => {
        const [t, d] = Array.isArray(it) ? it : [it];
        const inner = (
          <>
            <div className="mb-3 h-1 w-8 rounded-full bg-primary" />
            <h3 className="font-semibold text-foreground">{t}</h3>
            {d && <p className="mt-2 text-sm text-muted-foreground">{d}</p>}
            {to && (
              <p className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary">
                Learn more <ArrowRight className="h-3.5 w-3.5" />
              </p>
            )}
          </>
        );
        return to ? (
          <Link
            key={t}
            to={to as "/products/$slug"}
            params={{ slug: slugify(t ?? "") }}
            className={`${card} animate-fade-up`}
          >
            {inner}
          </Link>
        ) : (
          <div key={t} className={`${card} animate-fade-up`}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
