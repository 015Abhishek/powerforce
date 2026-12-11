import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid } from "../components/site";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Blog | Powerforce Energy Solution" },
      { name: "description", content: "Technical articles and company updates." },
      { property: "og:title", content: "Blog | Powerforce Energy Solution" },
      { property: "og:description", content: "Technical articles and company updates." },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <Page title="Blog" sub="Technical articles and company updates.">
      <Grid cols="md:grid-cols-3" items={[["How to choose the right UPS","Article"],["Extending battery life","Article"],["Why stabilizers matter","Article"]]} />
    </Page>
  );
}
