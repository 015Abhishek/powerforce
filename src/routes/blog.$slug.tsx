import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { DetailSidebar, Page, card, posts, slugify } from "../components/site";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const title = posts.find((p) => slugify(p) === params.slug) ?? "Article";
    return {
      meta: [
        { title: `${title} | Powerforce Energy Solution` },
        { name: "description", content: "Technical insights on UPS systems, batteries, and power quality." },
      ],
    };
  },
  component: BlogDetailPage,
});

const articleBody: Record<string, { paragraphs: string[]; takeaways: string[] }> = {
  "choosing-the-right-ups-for-your-business": {
    paragraphs: [
      "Choosing a UPS starts with understanding your connected load in watts/VA, power factor, and whether your equipment can tolerate a brief transfer time. For servers, CNC controllers, medical imaging, and telecom racks, a true double-conversion Online UPS provides zero transfer time and continuous voltage/frequency regulation.",
      "Always size your UPS with 20–30% headroom above peak running load to handle motor inrush currents and future expansion, and match the battery bank Ah rating to your required backup minutes.",
    ],
    takeaways: [
      "Use Online UPS (double-conversion) for critical IT, medical, and industrial loads",
      "Allow 20–30% capacity headroom for inrush currents and growth",
      "Verify input voltage window and generator compatibility before purchase",
    ],
  },
  "how-to-extend-smf-battery-life": {
    paragraphs: [
      "Sealed Maintenance-Free (SMF) VRLA batteries are sensitive to ambient temperature. Every 8–10°C rise above 25°C can cut expected battery service life nearly in half, making proper rack ventilation or air-conditioned battery rooms essential.",
      "Regular quarterly impedance checks, clean terminal torque, and avoiding deep over-discharge cycles help prevent sudden string failures during grid outages.",
    ],
    takeaways: [
      "Keep battery room ambient temperature near 25°C with good airflow",
      "Schedule quarterly impedance and float-voltage inspections",
      "Replace weak blocks early so they do not drag down healthy strings",
    ],
  },
  "servo-stabilizers-vs-static-voltage-regulators": {
    paragraphs: [
      "Servo-controlled voltage stabilizers use a motorized variac and buck-boost transformer to regulate wide input fluctuations (170V–270V 1-phase or 300V–470V 3-phase) with high overload tolerance and cost efficiency for industrial machinery.",
      "Static voltage regulators (SVRs) use IGBT/SCR solid-state switching for sub-cycle correction, making them ideal where ultra-fast response is required for sensitive semiconductor or lab equipment.",
    ],
    takeaways: [
      "Servo stabilizers excel for motors, CNCs, HVAC, and general plant loads",
      "Static stabilizers offer millisecond correction for ultra-sensitive electronics",
      "Pair with an isolation transformer if neutral-to-earth noise is present",
    ],
  },
};

const postImages: Record<string, string> = {
  "how-to-choose-the-right-ups": "/blog/choose-right-ups.jpg",
  "extending-battery-life": "/blog/extending-battery-life.jpg",
  "why-stabilizers-matter": "/products/servo-stabilizers.jpg",
};

function BlogDetailPage() {
  const { slug } = Route.useParams();
  const title = posts.find((p) => slugify(p) === slug) ?? slug.replace(/-/g, " ");
  const extra = articleBody[slug];

  return (
    <Page title={title} sub="Technical insights on UPS systems, batteries, and power quality.">
      <div className="mb-6">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to all articles
        </Link>
      </div>
      <div className="grid gap-8 lg:grid-cols-12">
        <article className={`${card} space-y-5 lg:col-span-8`}>
        <div className="aspect-[16/10] w-full overflow-hidden rounded-xl">
          <img
            src={postImages[slug] ?? "/blog/choose-right-ups.jpg"}
            alt={title}
            className="h-full w-full object-cover"
          />
        </div>
        <h2 className="text-2xl font-bold text-foreground">{title}</h2>

        {(extra?.paragraphs ?? [
          "Selecting and maintaining the right power-protection equipment—whether online UPS, industrial batteries, or servo voltage stabilizers—directly impacts equipment lifespan and uptime. Contact our Ahmedabad engineering team for site-specific sizing guidance.",
        ]).map((para) => (
          <p key={para} className="leading-relaxed text-muted-foreground">
            {para}
          </p>
        ))}

        {extra && (
          <div className="rounded-xl bg-slate-50 p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Key Takeaways
            </h3>
            <ul className="mt-3 space-y-2">
              {extra.takeaways.map((pt) => (
                <li key={pt} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Link
          to="/quote"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          Talk to an Engineer <ArrowRight className="h-4 w-4" />
        </Link>
      </article>
        <div className="lg:col-span-4">
          <DetailSidebar title="Need Power Advice?" />
        </div>
      </div>
    </Page>
  );
}
