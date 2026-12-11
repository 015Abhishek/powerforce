import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid, posts } from "../components/site";

export const Route = createFileRoute("/blog/")({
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
      <Grid to="/blog/$slug" cols="md:grid-cols-3" items={posts.map((p) => [p, "Article"])} />
    </Page>
  );
}
