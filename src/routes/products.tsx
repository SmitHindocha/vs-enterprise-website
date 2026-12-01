import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";
import { products } from "@/lib/site-content";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products | VS Enterprise Metal Components" },
      {
        name: "description",
        content:
          "Explore MS and Brass Nuts, Washers, Valve Pins, tyre-tube Dust Caps, Bolts, Screws, Electrical Pins and customized metal products from VS Enterprise.",
      },
      { property: "og:title", content: "Products | VS Enterprise" },
      {
        property: "og:description",
        content: "A precision-engineered range of MS and Brass components for industrial and commercial requirements.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <SiteLayout>
      <main>
        <section aria-labelledby="products-title" className="interior-heading">
          <div className="page-width interior-heading-grid">
            <div>
              <p className="interior-kicker">Our range</p>
              <h1 id="products-title">Metal components for the work ahead.</h1>
            </div>
            <p>
              We manufacture and supply high-quality MS (Mild Steel) and Brass components for diverse industrial and commercial requirements.
            </p>
          </div>
        </section>
        <section aria-label="Product categories" className="interior-content page-width">
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.number}>
                <span>{product.number}</span>
                <h2>{product.name}</h2>
                <p>Precision-engineered components, made and supplied for your business requirements.</p>
              </article>
            ))}
          </div>
          <p className="section-intro products-followup">
            Need a customized metal product? We also manufacture a wide range of customized components.
          </p>
        </section>
      </main>
    </SiteLayout>
  );
}