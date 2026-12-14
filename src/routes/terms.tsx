import { createFileRoute } from "@tanstack/react-router";
import { Page, card, company } from "../components/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Powerforce Energy Solution" },
      { name: "description", content: "Terms and conditions for using the Powerforce Energy Solution website and services." },
      { property: "og:title", content: "Terms & Conditions | Powerforce Energy Solution" },
      { property: "og:description", content: "Terms and conditions for using the Powerforce Energy Solution website and services." },
    ],
  }),
  component: TermsPage,
});

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: `By accessing www.powerforceindia.com, you agree to comply with these Terms & Conditions. This site is operated by ${company.name}, headquartered in Ahmedabad, Gujarat.`,
  },
  {
    title: "2. Product Specifications & Quotations",
    body: "All product specifications, kVA ratings, and images on www.powerforceindia.com are provided for general informational purposes and are subject to technical updates without prior notice. Final pricing, taxes, delivery schedules, warranty coverage, and AMC terms are governed strictly by the official written quotation and purchase order accepted by Powerforce Energy Solution Pvt. Ltd.",
  },
  {
    title: "3. Trademarks & Intellectual Property",
    body: "All Powerforce branding, logos, text, and custom graphics on this site are the property of Powerforce Energy Solution Pvt. Ltd. Hitachi, Schneider Electric/APC, Vertiv, Exide, and Comtech are trademarks of their respective owners.",
  },
  {
    title: "4. Governing Law & Jurisdiction",
    body: "All disputes are subject to the exclusive jurisdiction of the courts in Ahmedabad, Gujarat, India.",
  },
];

function TermsPage() {
  return (
    <Page title="Terms & Conditions" sub="Terms for using this website and requesting quotations.">
      <div className="max-w-3xl space-y-4">
        {sections.map((s) => (
          <div key={s.title} className={card}>
            <h2 className="text-base font-bold text-foreground">{s.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
