import { createFileRoute } from "@tanstack/react-router";
import { Page, Grid, products } from "../components/site";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products | Powerforce Energy Solution" },
      { name: "description", content: "Our complete catalogue of power products." },
      { property: "og:title", content: "Products | Powerforce Energy Solution" },
      { property: "og:description", content: "Our complete catalogue of power products." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <Page title="Products" sub="Our complete catalogue of power products.">
      <Grid to="/products/$slug" items={products} />
    </Page>
  );
}
