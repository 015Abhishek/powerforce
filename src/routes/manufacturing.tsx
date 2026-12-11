import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid } from "../components/site";

export const Route = createFileRoute("/manufacturing")({
  head: () => ({
    meta: [
      { title: "Manufacturing | Powerforce Energy Solution" },
      { name: "description", content: "Manufacturing capabilities, quality assurance and engineering infrastructure." },
      { property: "og:title", content: "Manufacturing | Powerforce Energy Solution" },
      { property: "og:description", content: "Manufacturing capabilities, quality assurance and engineering infrastructure." },
    ],
  }),
  component: ManufacturingPage,
});

function ManufacturingPage() {
  return (
    <Page title="Manufacturing" sub="Manufacturing capabilities, quality assurance and engineering infrastructure.">
      <Grid cols="md:grid-cols-3" items={["Capabilities","Quality Assurance","Engineering"]} />
    </Page>
  );
}
