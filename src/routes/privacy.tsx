import { createFileRoute } from "@tanstack/react-router";
import { Page, card, company } from "../components/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Powerforce Energy Solution" },
      { name: "description", content: "How Powerforce Energy Solution Pvt. Ltd. collects, uses, and protects your information." },
      { property: "og:title", content: "Privacy Policy | Powerforce Energy Solution" },
      { property: "og:description", content: "How Powerforce Energy Solution Pvt. Ltd. collects, uses, and protects your information." },
    ],
  }),
  component: PrivacyPage,
});

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you submit a quote request, service inquiry, or contact form on our website, we collect your name, company name, email address, phone number, and project requirements so our engineering team can respond accurately.",
  },
  {
    title: "2. How We Use Your Information",
    body: "Your contact and technical details are used strictly to prepare quotations, schedule site surveys, coordinate AMC or breakdown support, and communicate regarding your Powerforce products and services. We never sell or rent your personal data to third parties.",
  },
  {
    title: "3. Data Security & Retention",
    body: "We maintain reasonable administrative and technical safeguards to protect your inquiry records from unauthorized access. Information is retained only as long as necessary to fulfill your service request or comply with applicable Indian business regulations.",
  },
  {
    title: "4. Contact Us",
    body: `If you have questions about this Privacy Policy or wish to update or delete your contact details, please reach out to ${company.name} at ${company.email} or call ${company.phones[0]}.`,
  },
];

function PrivacyPage() {
  return (
    <Page title="Privacy Policy" sub="How we handle and protect your information.">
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
