import { createFileRoute } from "@tanstack/react-router";
import { Page, card } from "../components/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery | Powerforce Energy Solution" },
      { name: "description", content: "Installations, projects, and equipment deployments across India." },
      { property: "og:title", content: "Gallery | Powerforce Energy Solution" },
      { property: "og:description", content: "Installations, projects, and equipment deployments across India." },
    ],
  }),
  component: GalleryPage,
});

const galleryItems = [
  {
    title: "Data Centre UPS & Server Racks",
    src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Industrial Electrical Panels",
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Solar & Inverter Integration",
    src: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "High-Voltage Switchyard",
    src: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Battery Bank & Energy Storage",
    src: "https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Commercial Power Conditioning",
    src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "On-Site Engineering & Testing",
    src: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Critical Facility Backup",
    src: "https://images.unsplash.com/photo-1565514020179-026b92b84bb6?auto=format&fit=crop&w=800&q=80",
  },
];

function GalleryPage() {
  return (
    <Page title="Gallery" sub="Installations, projects, and equipment deployments.">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {galleryItems.map((item) => (
          <div key={item.title} className={`${card} animate-fade-up overflow-hidden p-3`}>
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="aspect-square w-full rounded-xl object-cover"
            />
            <p className="mt-3 px-1 text-sm font-semibold text-foreground">{item.title}</p>
          </div>
        ))}
      </div>
    </Page>
  );
}
