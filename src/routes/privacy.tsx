import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Powerforce Energy Solution" },
      { name: "description", content: "How we handle your information." },
      { property: "og:title", content: "Privacy Policy | Powerforce Energy Solution" },
      { property: "og:description", content: "How we handle your information." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <Page title="Privacy Policy" sub="How we handle your information.">
      <p className="max-w-3xl text-muted-foreground">Your full privacy policy text will appear here.</p>
    </Page>
  );
}
