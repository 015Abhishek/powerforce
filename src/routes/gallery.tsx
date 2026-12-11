import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Powerforce Energy Solution" },
      { name: "description", content: "Installations, projects, awards and equipment deployments." },
      { property: "og:title", content: "Gallery | Powerforce Energy Solution" },
      { property: "og:description", content: "Installations, projects, awards and equipment deployments." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  return (
    <Page title="Gallery" sub="Installations, projects, awards and equipment deployments.">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="aspect-square rounded-lg bg-accent" />)}</div>
    </Page>
  );
}
