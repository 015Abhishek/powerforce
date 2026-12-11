import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | Powerforce Energy Solution" },
      { name: "description", content: "Terms for using this website." },
      { property: "og:title", content: "Terms & Conditions | Powerforce Energy Solution" },
      { property: "og:description", content: "Terms for using this website." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <Page title="Terms & Conditions" sub="Terms for using this website.">
      <p className="max-w-3xl text-muted-foreground">Your full terms and conditions will appear here.</p>
    </Page>
  );
}
