import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid, dealers } from "../components/site";

export const Route = createFileRoute("/dealers/")({
  head: () => ({
    meta: [
      { title: "Dealer Network | Powerforce Energy Solution" },
      { name: "description", content: "Find a partner near you, or become one." },
      { property: "og:title", content: "Dealer Network | Powerforce Energy Solution" },
      { property: "og:description", content: "Find a partner near you, or become one." },
    ],
  }),
  component: DealersPage,
});

function DealersPage() {
  return (
    <Page title="Dealer Network" sub="Find a partner near you, or become one.">
      <Grid to="/dealers/$slug" items={dealers.map((r) => [r, "Regional partners"])} />
    </Page>
  );
}
