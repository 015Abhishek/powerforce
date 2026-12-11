import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { Page, card, company } from "../components/site";

export const Route = createFileRoute("/quote")({
  head: () => ({
    meta: [
      { title: "Request a Quote | Powerforce Energy Solution" },
      {
        name: "description",
        content:
          "Request a custom quote for UPS systems, batteries, servo stabilizers, or power services from Powerforce Energy Solution Pvt. Ltd., Ahmedabad.",
      },
    ],
  }),
  component: QuotePage,
});

function QuotePage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <Page
      title="Request a Quote"
      sub="Share your load capacity, application, and location. Our engineering team will recommend the right power solution."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {submitted ? (
            <div className={`${card} border-primary/40 bg-emerald-50/50 text-center`}>
              <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold text-foreground">Quote Request Received</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Thank you for contacting {company.name}. Our team will review your requirements and
                get back to you shortly. For urgent inquiries, call {company.phones[0]}.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`${card} space-y-5`}>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-foreground">Full Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground">Company / Organization</label>
                  <input
                    type="text"
                    placeholder="Company name"
                    className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-foreground">Phone Number *</label>
                  <input
                    required
                    type="tel"
                    placeholder="+91 98XXX XXXXX"
                    className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground">Email Address *</label>
                  <input
                    required
                    type="email"
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-foreground">Application Sector</label>
                  <select className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary">
                    <option>Home &amp; Office</option>
                    <option>Business / Commercial</option>
                    <option>Industrial / Manufacturing</option>
                    <option>Data Centre / IT</option>
                    <option>Healthcare / Labs</option>
                    <option>UPS Rental / Event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground">
                    Estimated Load / Capacity (kVA)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10 kVA, 60 kVA, 200 kVA"
                    className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground">City / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Ahmedabad, Vadodara, Surat, Rajkot"
                  className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground">Requirement Details</label>
                <textarea
                  rows={4}
                  placeholder="Describe your UPS, battery, stabilizer, or service requirement..."
                  className="mt-1.5 w-full rounded-lg border bg-background px-3.5 py-2.5 text-sm outline-none focus:border-primary"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
              >
                Submit Quote Request
              </button>
            </form>
          )}
        </div>

        <div className="space-y-4">
          <div className={card}>
            <h3 className="font-semibold text-foreground">Direct Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{company.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-primary" />
                <span>{company.phones.join(" / ")}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-primary" />
                <span>{company.email}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
}
