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
    body: "Powerforce Energy Solution Pvt. Ltd. (\"Powerforce,\" \"we,\" or \"us\") collects personal and business contact details voluntarily submitted via our Get a Quote, Contact, Support/Complaint, and Dealer Inquiry forms (name, company, designation, phone, email, and site location).",
  },
  {
    title: "2. How We Use Your Information",
    body: "Your details are used strictly to prepare technical proposals, schedule site audits, and provide customer support. We never sell, rent, or trade your data to third parties.",
  },
  {
    title: "3. OEM Warranty Sharing",
    body: "Information is shared with OEM partners (such as Hitachi or APC by Schneider Electric) only when required for product warranty registration.",
  },
  {
    title: "4. Contact Us",
    body: `For data queries or to update your contact details, please contact ${company.name} at powerforce.ahd@gmail.com or call ${company.phones[0]}.`,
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
