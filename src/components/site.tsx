import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Phone, Mail, MapPin, ArrowRight, Search, X, ChevronDown, Menu } from "lucide-react";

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
  "Vertiv (Liebert)",
  "APC / Schneider Electric",
  "Exide",
  "Delta",
  "BPE",
  "Comtech",
  "Chloride",
  "Genus",
  "Luminous",
  "Stallion",
];

export const processSteps = [
  {
    step: "01",
    title: "Assess",
    desc: "Our engineers conduct a thorough on-site load study, harmonic and power-quality audit, earthing verification, and backup-runtime analysis so every kVA and Ah is sized accurately for your facility.",
  },
  {
    step: "02",
    title: "Design",
    desc: "We engineer a tailored power architecture—selecting the right Online UPS, SMF/tubular/lithium battery bank, servo voltage stabilizer, and custom switchgear or rack layout for N+1 reliability.",
  },
  {
    step: "03",
    title: "Install",
    desc: "From safe equipment dispatch and cabling to full-load bank testing and handover, our field team commissions your system cleanly with minimal disruption to your daily operations.",
  },
  {
    step: "04",
    title: "Support",
    desc: "Stay protected year-round with preventive AMC contracts, real-time battery and remote monitoring, 1–500 kVA UPS hire during shutdowns, and 24/7 breakdown response across Gujarat and India.",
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
    summary: "Hitachi Hi-Rel & HM Series modular IT UPS systems for mission-critical commercial and enterprise data centres.",
    applications: "Data centres, hospitals, manufacturing plants, and enterprise IT.",
    highlights: ["True double-conversion online topology", "IGBT-based design & DSP control", "Modular scalable backup configurations"],
  },
  "online-ups": {
    category: "UPS Systems",
    summary: "True double-conversion online UPS (1 kVA – 500 kVA, plus Vertiv Liebert ITA2 40 kVA, NXC10 60 kVA, Iton 200 kVA, HIPULSE-U 500 kVA, EXL S1 300–1200 kW, Trinergy Cube 150 kW–3.4 MW).",
    applications: "Servers, network closets, diagnostic labs, POS networks, and enterprise data centres.",
    highlights: ["1 kVA – 20 kVA (1-Ph/3-Ph) up to 3.4 MW", "IGBT-based with LCD fault-logging display", "Zero transfer time & pure sine wave output"],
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
    summary: "Sealed Maintenance-Free (SMF) VRLA batteries: Exide SMF (12V 7Ah, 18Ah, 26Ah, 32Ah, 65Ah), Exide PowerSafe Plus, Hitachi, Vertiv, and Chloride SafePower (7–12Ah) & Dragon (4–6Ah).",
    applications: "UPS systems, telecom racks, data centres, and emergency lighting.",
    highlights: ["High-discharge rate & rapid recharge", "Spill-proof VRLA design", "Long float-service cycle life"],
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
    summary: "Comtech & Powerforce single-phase and three-phase servo & automatic voltage stabilizers (10 kVA to 500 kVA), balance and unbalance types.",
    applications: "Industrial machinery, medical imaging, IT servers, and commercial buildings.",
    highlights: ["Air-cooled & oil-cooled options (10–500 kVA)", "170V–270V (1-Ph) / 380V–440V (3-Ph) input", "Digital microprocessor controller"],
  },
  inverters: {
    category: "Backup Power",
    summary: "Pure sine wave inverters (1–5 kVA) from Genus & Luminous, plus Stallion DSP-based DC Battery Chargers.",
    applications: "Homes, clinics, retail shops, and small offices.",
    highlights: ["230V AC output, ~90% efficiency", "BIS compliant & DSP digital control", "Quiet pure sine wave operation"],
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
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastY = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  const submenus: Record<string, { label: string; to: string; slug: string }[]> = {
    "/products": products.map((p) => ({ label: p, to: "/products/$slug", slug: slugify(p) })),
    "/solutions": solutions.map(([t]) => ({ label: t, to: "/solutions/$slug", slug: slugify(t) })),
    "/services": services.map((s) => ({ label: s, to: "/services/$slug", slug: slugify(s) })),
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
      <div className="flex w-full items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <Link
          to="/"
          aria-label="Powerforce Home"
          className={`shrink-0 transition-all duration-300 sm:ml-14 ${scrolled
            ? "rounded-full bg-white/45 px-4 py-1.5 shadow-sm ring-1 ring-slate-900/10 backdrop-blur-lg"
            : "bg-transparent px-0 py-1.5"
            }`}
        >
          <BrandLogo />
        </Link>

        {/* Center pill nav with dot separators + dropdowns */}
        <nav className="hidden items-center gap-3 rounded-full bg-white/95 px-7 py-3 text-[15px] font-medium text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md lg:ml-auto lg:flex">
          {nav.map(([to, n], idx) => {
            const items = submenus[to];
            const isOpen = openMenu === to;
            const isCurrent = pathname === to || pathname.startsWith(`${to}/`);
            return (
              <div
                key={to}
                className="relative flex items-center gap-3"
                onMouseEnter={() => items && setOpenMenu(to)}
                onMouseLeave={() => items && setOpenMenu(null)}
              >
                {idx > 0 && <span className="h-1.5 w-1.5 rounded-full bg-slate-300" aria-hidden="true" />}
                {items ? (
                  <div className="inline-flex items-center gap-0.5">
                    <Link
                      to={to}
                      onClick={() => setOpenMenu(null)}
                      className={`whitespace-nowrap transition-colors ${isOpen || isCurrent ? "font-semibold text-primary" : "text-slate-800"
                        }`}
                    >
                      {n}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setOpenMenu(isOpen ? null : to)}
                      aria-label={`Toggle ${n} menu`}
                      className={`inline-flex items-center p-0.5 transition-colors ${isOpen || isCurrent ? "text-primary" : "text-slate-800"
                        }`}
                    >
                      <ChevronDown className={`h-3.5 w-3.5 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                ) : (
                  <Link
                    to={to}
                    onClick={() => setOpenMenu(null)}
                    className={`whitespace-nowrap transition-colors ${isCurrent ? "font-semibold text-primary" : "text-slate-800"
                      }`}
                  >
                    {n}
                  </Link>
                )}
                {items && isOpen && (
                  <div className="absolute top-full left-0 z-40 pt-3">
                    <div
                      className={`rounded-2xl border bg-white/95 py-2 shadow-lg backdrop-blur-md ${items.length > 7 ? "w-[26rem]" : "w-60"
                        }`}
                    >
                      <Link
                        to={to}
                        onClick={() => setOpenMenu(null)}
                        className="block border-b px-4 py-2 text-xs font-semibold uppercase tracking-wider text-primary"
                      >
                        All {n} →
                      </Link>
                      <div className={items.length > 7 ? "grid grid-cols-2 gap-x-2" : ""}>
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
                    </div>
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
                <Search className="h-4.5 w-4.5 shrink-0 text-primary" />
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
            className="hidden items-center gap-2.5 rounded-full bg-white/95 py-2 pr-5 pl-2 text-[15px] font-semibold text-primary shadow-md ring-1 ring-primary/25 backdrop-blur-md sm:inline-flex"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <ArrowRight className="h-4 w-4" />
            </span>
            <span>Get a Quote</span>
          </Link>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-slate-800 shadow-md ring-1 ring-slate-900/10 backdrop-blur-md lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile 3-line dropdown menu */}
      {mobileOpen && (
        <nav className="mx-4 mb-3 flex flex-col gap-1 rounded-2xl border bg-white/95 p-3 text-sm font-medium text-slate-800 shadow-lg backdrop-blur-md lg:hidden">
          {nav.map(([to, n]) => {
            const isCurrent = pathname === to || pathname.startsWith(`${to}/`);
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setMobileOpen(false)}
                className={`rounded-xl px-4 py-2.5 ${isCurrent ? "bg-sky-50 font-semibold text-primary" : "text-slate-700"
                  }`}
              >
                {n}
              </Link>
            );
          })}
          <Link
            to="/quote"
            onClick={() => setMobileOpen(false)}
            className="mt-1 rounded-xl bg-primary px-4 py-2.5 text-center font-semibold text-primary-foreground sm:hidden"
          >
            Get a Quote
          </Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isDetailSlug = /^\/(products|services|solutions|dealers|blog)\/[^/]+$/.test(pathname);

  return (
    <>
      {pathname !== "/quote" && !isDetailSlug && (
        <section className="border-t bg-slate-50/70 px-6 py-12">
          <div className={`${card} mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center`}>
            <div>
              <h3 className="text-lg font-bold text-foreground">
                Need a Tailored Power Backup or Engineering Quote?
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Share your kVA requirement, backup runtime, or site details for a fast response from our team.
              </p>
            </div>
            <Link
              to="/quote"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              Get a Quote <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      )}
      <footer className="relative border-t bg-gradient-to-b from-slate-900 to-slate-950 px-6 py-14 text-sm text-slate-200">
        <div className="mb-6 ml-5 xl:mb-0 xl:ml-0 xl:absolute xl:top-14 xl:left-16">
          <div className="inline-block rounded-xl bg-white/95 px-3 py-1.5 shadow-sm">
            <BrandLogo />
          </div>
        </div>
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
        <div className="mx-auto mt-3 max-w-6xl text-xs text-slate-400">
          This Website is designed and developed by{" "}
          <a
            href="https://www.gandhimediasolutions.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-200 underline-offset-4 hover:text-white hover:underline"
          >
            Gandhi Media Solution
          </a>
        </div>
      </footer>
    </>
  );
}

export function Page({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <>
      <section className="border-b bg-gradient-to-br from-sky-50 via-blue-50/40 to-white px-6 pt-44 pb-16">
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

export const productImages: Record<string, string> = {
  "hitachi-ups": "/products/hitachi-ups.jpg",
  "online-ups": "/products/online-ups.jpg",
  "offline-ups": "/products/offline-ups.jpg",
  "industrial-ups": "/products/industrial-ups.jpg",
  "smf-batteries": "/products/smf-batteries.jpg",
  "tubular-batteries": "/products/tubular-batteries.jpg",
  "lithium-batteries": "/products/lithium-batteries.jpg",
  "servo-stabilizers": "/products/servo-stabilizers.jpg",
  inverters: "/products/inverters.jpg",
  "solar-inverters": "/products/solar-inverters.jpg",
  "isolation-transformers": "/products/isolation-transformers.jpg",
  "power-conditioners": "/products/isolation-transformers.jpg",
  "battery-racks": "/products/battery-racks.jpg",
  "industrial-power-lines": "/products/industrial-power-lines.jpg",
};

export const serviceImages: Record<string, string> = {
  "ups-maintenance-contracts": "/services/ups-maintenance-contracts.jpg",
  "battery-monitoring": "/services/battery-monitoring.jpg",
  "remote-monitoring": "/services/remote-monitoring.jpg",
  "ups-hire": "/services/ups-hire.jpg",
  "relocation-disposal": "/services/relocation-disposal.jpg",
  installation: "/services/installation.jpg",
  "power-audits": "/services/power-audits.jpg",
  "24-7-breakdown-support": "/services/24-7-breakdown-support.jpg",
};

export const serviceDetails: Record<string, { summary: string }> = {
  "ups-maintenance-contracts": {
    summary: "Preventive & comprehensive AMC plans with scheduled inspections, thermal checks, and priority spares.",
  },
  "battery-monitoring": {
    summary: "Impedance, voltage, and load-bank testing to catch weak cells early and maximize battery bank life.",
  },
  "remote-monitoring": {
    summary: "24/7 telemetry for UPS load, battery health, and fault alerts via SNMP, Modbus, and cloud dashboards.",
  },
  "ups-hire": {
    summary: "Flexible 1–500 kVA UPS rental units for planned shutdowns, events, and emergency backup.",
  },
  "relocation-disposal": {
    summary: "Safe rigging, transport, recommissioning, and eco-compliant battery & e-waste disposal.",
  },
  installation: {
    summary: "Turnkey site preparation, cabling, switchgear integration, and full-load commissioning.",
  },
  "power-audits": {
    summary: "Harmonic, power-quality, and earthing diagnostics to eliminate downtime and equipment faults.",
  },
  "24-7-breakdown-support": {
    summary: "Round-the-clock field engineer dispatch and rapid fault resolution across Gujarat and India.",
  },
};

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

export function DetailSidebar({
  title = "Need Expert Assistance?",
  subtitle = "Speak directly with our Ahmedabad engineering desk for sizing, pricing, or on-site support.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <aside className="space-y-6">
      <div className={`${card} space-y-4 bg-gradient-to-br from-sky-50/70 to-white`}>
        <h3 className="text-lg font-bold text-foreground">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
        <div className="space-y-2.5 border-t pt-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2.5">
            <Phone className="h-4 w-4 shrink-0 text-primary" />
            <span>{company.phones[0]}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="h-4 w-4 shrink-0 text-primary" />
            <span>{company.email}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>Ahmedabad, Gujarat · Pan-India Support</span>
          </div>
        </div>
        <Link
          to="/quote"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm"
        >
          Request a Quote <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className={`${card} space-y-3`}>
        <div className="text-xs font-semibold uppercase tracking-wider text-primary">
          Why Powerforce
        </div>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li>• Incorporated 2012 · 32+ professionals</li>
          <li>• 24/7 breakdown &amp; AMC support</li>
          <li>• Authorized partner for 11+ global brands</li>
        </ul>
      </div>
    </aside>
  );
}
