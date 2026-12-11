import { createFileRoute } from "@tanstack/react-router";
import { Page } from "../components/site";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Get a Quote | Powerforce Energy Solution" },
      { name: "description", content: "Tell us your industrial, commercial or custom power needs." },
      { property: "og:title", content: "Get a Quote | Powerforce Energy Solution" },
      { property: "og:description", content: "Tell us your industrial, commercial or custom power needs." },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  return (
    <Page title="Get a Quote" sub="Tell us your industrial, commercial or custom power needs.">
      <form action="mailto:powerforce.ahd@gmail.com" method="post" encType="text/plain" className="grid max-w-2xl gap-4 sm:grid-cols-2">
        <input required name="name" placeholder="Name" className="rounded-md border bg-background px-3 py-2" />
        <input required name="phone" placeholder="Phone" className="rounded-md border bg-background px-3 py-2" />
        <input name="email" type="email" placeholder="Email" className="rounded-md border bg-background px-3 py-2 sm:col-span-2" />
        <select name="type" className="rounded-md border bg-background px-3 py-2 sm:col-span-2"><option>Industrial</option><option>Commercial</option><option>Custom</option></select>
        <textarea name="message" rows={4} placeholder="Your requirement" className="rounded-md border bg-background px-3 py-2 sm:col-span-2" />
        <button className="rounded-md bg-primary px-6 py-3 font-semibold text-primary-foreground sm:col-span-2">Send Request</button>
      </form>
    </Page>
  );
}
