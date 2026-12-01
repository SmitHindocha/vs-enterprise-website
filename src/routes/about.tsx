import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/site-layout";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us | VS Enterprise, Jamnagar" },
      {
        name: "description",
        content:
          "Learn about VS Enterprise: over 15 years of metal component manufacturing and supply experience, quality finishing, and customer partnerships across India.",
      },
      { property: "og:title", content: "About VS Enterprise | Jamnagar" },
      {
        property: "og:description",
        content: "Quality, workmanship and reliable MS and Brass components from Jamnagar, Gujarat.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <main>
        <section aria-labelledby="about-title" className="interior-heading">
          <div className="page-width interior-heading-grid">
            <div>
              <p className="interior-kicker">About VS Enterprise</p>
              <h1 id="about-title">Experience in every detail.</h1>
            </div>
            <p>
              Based in Jamnagar, Gujarat, we make and supply quality MS and Brass components to industrial and commercial customers across India.
            </p>
          </div>
        </section>
        <section className="interior-content page-width about-copy">
          <div>
            <h2>A commitment built over time</h2>
            <p>
              With over 15 years of experience, VS Enterprise has built strong business relationships with customers across India through superior workmanship, dependable product quality, competitive pricing, and customer satisfaction.
            </p>
            <p>
              From Nuts, Washers, Valve Pins and Dust Caps to Bolts, Screws, Electrical Pins and customized metal products, we work to deliver consistency and reliability with every order.
            </p>
            <p>
              We believe in building lasting partnerships by delivering products that meet industry expectations and add value to our customers' businesses.
            </p>
          </div>
          <div>
            <h2>Protective copper and nickel finish</h2>
            <p>
              Our products undergo a specialized electroplating process. Copper coating comes first, followed by nickel electroplating to create a multi-layer protective finish.
            </p>
            <div aria-label="Electroplating process" className="plating-steps">
              <div className="plating-step">
                <span>01</span>
                <div><strong>Copper coating</strong><p>The first layer in our specialized finishing process.</p></div>
              </div>
              <div className="plating-step">
                <span>02</span>
                <div><strong>Nickel electroplating</strong><p>Enhances surface quality and helps protect against corrosion, rust and wear.</p></div>
              </div>
            </div>
          </div>
        </section>
        <section className="about-section">
          <div className="about-inner page-width">
            <p className="about-index">VS ENTERPRISE · JAMNAGAR</p>
            <div className="about-content">
              <h2>Your reliable partner for quality metal components.</h2>
              <p>Supplying businesses across India with a focus on quality, durability and lasting partnerships.</p>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}