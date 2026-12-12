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
    body: `By accessing this website, you agree to comply with these Terms & Conditions. This site is operated by ${company.name}, headquartered in Ahmedabad, Gujarat.`,
  },
  {
    title: "2. Product Specifications & Quotations",
    body: "Product descriptions, kVA ratings, and technical specifications shown on this website are for general reference. Final equipment sizing, pricing, delivery timelines, and warranty terms are governed by the formal written quotation issued by Powerforce.",
  },
  {
    title: "3. Intellectual Property",
    body: "All Powerforce branding, logos, text, and custom graphics on this site are the property of Powerforce Energy Solution Pvt. Ltd. Manufacturer trademarks (such as Hitachi, Vertiv, Exide, APC, and Comtech) belong to their respective owners.",
  },
  {
    title: "4. Governing Law",
    body: "These terms are governed by the laws of India, with jurisdiction in Ahmedabad, Gujarat.",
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
