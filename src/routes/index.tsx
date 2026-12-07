import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { SiteLayout } from "@/components/site-layout";
import fastenersImage from "@/assets/fasteners-showcase.jpg";
import { Button } from "@/components/ui/button";
import { companyIntroduction, companyRegistration } from "@/lib/site-content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VS Enterprise | Quality Metal Components from Jamnagar" },
      {
        name: "description",
        content:
          "VS Enterprise manufactures and supplies MS and Brass components from Jamnagar, Gujarat, to industrial and commercial customers across India.",
      },
      { property: "og:title", content: "VS Enterprise | Quality Metal Components" },
      {
        property: "og:description",
        content:
          "A trusted Jamnagar manufacturer and supplier of Nuts, Washers, Valve Pins, Dust Caps, Bolts, Screws, Electrical Pins and customized metal products.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <main>
        <section aria-labelledby="home-title" className="hero-section">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow hero-eyebrow"><span /> Industrial components · Jamnagar, India</p>
              <h1 id="home-title">VS Enterprise</h1>
              <p className="hero-description">
                Your reliable partner for quality MS and Brass metal components, supplying businesses across India.
              </p>
              <Link className="hero-link" to="/products">
                Discover our products <ArrowRight aria-hidden="true" />
              </Link>
              <div aria-label="Over 15 years of experience" className="hero-proof">
                <span className="proof-rule" />
                <span><strong>15+</strong> years of experience</span>
              </div>
            </div>
            <div className="hero-image-wrap">
              <img
                alt="Catalogue arrangement of zinc-plated nuts, washers, bolts and screws, brass pins, and black tyre-tube dust caps"
                className="hero-image"
                height={1024}
                src={fastenersImage}
                width={1600}
              />
              <div className="image-caption"><span>Built for industry</span><span>Jamnagar · Gujarat</span></div>
            </div>
          </div>
        </section>

        <section aria-label="Company overview" className="overview-band">
          <div className="overview-inner page-width">
            <p><strong>15+</strong><span>Years of experience</span></p>
            <span aria-hidden="true" className="overview-divider" />
            <p><strong>MS &amp; Brass</strong><span>Metal components</span></p>
            <span aria-hidden="true" className="overview-divider" />
            <p><strong>India</strong><span>Supplying businesses nationwide</span></p>
          </div>
        </section>

        <section aria-labelledby="intro-title" className="home-intro">
          <div className="page-width home-intro-heading">
            <div>
              <p className="eyebrow"><span /> Welcome to VS Enterprise</p>
              <h2 id="intro-title">Quality components.<br />Dependable partnerships.</h2>
            </div>
            <div className="home-intro-copy">
              {companyIntroduction.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <p>VS Enterprise – Your Reliable Partner for Quality Metal Components.</p>
              <p className="registration-line">{companyRegistration}</p>
              <Button asChild className="nav-cta" size="sm">
                <Link to="/about">More about us <ArrowUpRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}