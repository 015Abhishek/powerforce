import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid, services } from "../components/site";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "Support & Services | Powerforce Energy Solution" },
      { name: "description", content: "Keeping your power systems healthy, all year round." },
      { property: "og:title", content: "Support & Services | Powerforce Energy Solution" },
      { property: "og:description", content: "Keeping your power systems healthy, all year round." },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <Page title="Support & Services" sub="Keeping your power systems healthy, all year round.">
      <Grid to="/services/$slug" items={services} />
    </Page>
  );
}
