import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid } from "../components/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Powerforce | Powerforce Energy Solution" },
      { name: "description", content: "Company profile, three decades of expertise, mission and milestones." },
      { property: "og:title", content: "About Powerforce | Powerforce Energy Solution" },
      { property: "og:description", content: "Company profile, three decades of expertise, mission and milestones." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Page title="About Powerforce" sub="Company profile, three decades of expertise, mission and milestones.">
      <Grid cols="md:grid-cols-3" items={[["Our Mission","Keep every critical load running with dependable, efficient power."],["Milestones","Thousands of installations across homes, businesses and industries."],["Credentials","Certified engineers, quality-assured products and trusted brand partners."]]} />
    </Page>
  );
}
