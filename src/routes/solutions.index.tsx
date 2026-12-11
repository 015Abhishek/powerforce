import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid, solutions } from "../components/site";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions | Powerforce Energy Solution" },
      { name: "description", content: "Power solutions for every scale." },
      { property: "og:title", content: "Solutions | Powerforce Energy Solution" },
      { property: "og:description", content: "Power solutions for every scale." },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <Page title="Solutions" sub="Power solutions for every scale.">
      <Grid to="/solutions/$slug" cols="md:grid-cols-3" items={solutions} />
    </Page>
  );
}
