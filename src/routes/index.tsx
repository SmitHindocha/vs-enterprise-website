import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";

import fastenersImage from "@/assets/fasteners-showcase.jpg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "VS Enterprise | Industrial Nuts, Washers, Bolts & More" },
      {
        name: "description",
        content:
          "VS Enterprise manufactures and supplies nuts, washers, tyre-tube dust caps, bolts and screws from Jamnagar, Gujarat to businesses across India.",
      },
      { property: "og:title", content: "VS Enterprise | Industrial Fasteners" },
      {
        property: "og:description",
        content:
          "15+ years of experience manufacturing and supplying fasteners from Jamnagar to businesses across India.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const products = [
  { number: "01", name: "Nuts", detail: "Reliable essentials for secure fastening." },
  { number: "02", name: "Washers", detail: "Made to support a dependable fit." },
  {
    number: "03",
    name: "Dust caps",
    detail: "Tyre-tube caps for practical everyday protection.",
  },
  { number: "04", name: "Bolts & screws", detail: "Fastening solutions for business supply." },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <header className="site-header">
        <div className="site-header-inner page-width">
          <a aria-label="VS Enterprise home" className="brand-lockup" href="#home" onClick={closeMenu}>
            <span className="brand-mark" aria-hidden="true">VS</span>
            <span className="brand-name">VS <span>Enterprise</span></span>
          </a>
          <Button
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className="mobile-menu-toggle sm:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            size="icon"
            variant="ghost"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </Button>
          <nav aria-label="Main navigation" className={`site-nav${menuOpen ? " is-open" : ""}`}>
            <a href="#products" onClick={closeMenu}>Products</a>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#location" onClick={closeMenu}>Our reach</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <Button asChild className="nav-cta" size="sm">
              <a href="#products" onClick={closeMenu}>Explore our range <ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </nav>
        </div>
      </header>

      <section aria-labelledby="hero-title" className="hero-section" id="home">
        <div className="hero-inner page-width">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow"><span /> Industrial fasteners · Jamnagar, India</p>
            <h1 id="hero-title">The small parts that hold business together.</h1>
            <p className="hero-description">
              Nuts, washers, tyre-tube dust caps, bolts and screws — manufactured and supplied with over 15 years of experience.
            </p>
            <a className="hero-link" href="#products">
              Discover our products <ArrowDownRight aria-hidden="true" />
            </a>
            <div aria-label="Over 15 years of experience" className="hero-proof">
              <span className="proof-rule" />
              <span><strong>15+</strong> years of experience</span>
            </div>
          </div>
          <div className="hero-image-wrap">
            <img
              alt="A selection of metal nuts, washers, bolts and screws with black tyre-tube dust caps"
              className="hero-image"
              height={1024}
              src={fastenersImage}
              width={1600}
            />
            <div className="image-caption"><span>Built for everyday industry</span><span>Jamnagar · Gujarat</span></div>
          </div>
          <a aria-label="Scroll to products" className="hero-scroll" href="#products"><ArrowDownRight aria-hidden="true" /></a>
        </div>
      </section>

      <section aria-label="Company overview" className="overview-band">
        <div className="overview-inner page-width">
          <p><strong>15+</strong><span>Years of experience</span></p>
          <span aria-hidden="true" className="overview-divider" />
          <p><strong>4</strong><span>Core product categories</span></p>
          <span aria-hidden="true" className="overview-divider" />
          <p><strong>India</strong><span>Supply to businesses nationwide</span></p>
        </div>
      </section>

      <section aria-labelledby="products-title" className="products-section section-space" id="products">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow"><span /> What we make & supply</p>
              <h2 id="products-title">The right components<br />for the work ahead.</h2>
            </div>
            <p className="section-intro">A focused range of everyday fastening essentials, manufactured and supplied for businesses across India.</p>
          </div>
          <div className="product-list">
            {products.map((product) => (
              <article className="product-row" key={product.number}>
                <span className="product-number">{product.number}</span>
                <h3>{product.name}</h3>
                <p>{product.detail}</p>
                <ArrowUpRight aria-hidden="true" className="product-arrow" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="about-title" className="about-section" id="about">
        <div className="about-inner page-width">
          <p className="about-index">01 / ABOUT VS ENTERPRISE</p>
          <div className="about-content">
            <h2 id="about-title">Experience in every detail.</h2>
            <p>
              For over 15 years, VS Enterprise has worked in the manufacture and supply of essential fasteners and tyre-tube dust caps. From Jamnagar, Gujarat, we serve businesses looking for a dependable supply partner across India.
            </p>
            <div className="about-note"><span className="about-note-line" /><span>Made and supplied for business.</span></div>
          </div>
          <div aria-hidden="true" className="about-stamp"><span>VS</span><span>ESTABLISHED<br />IN JAMNAGAR</span></div>
        </div>
      </section>

      <section aria-labelledby="reach-title" className="reach-section section-space" id="location">
        <div className="reach-inner page-width">
          <div className="reach-marker" aria-hidden="true"><span /></div>
          <div className="reach-copy">
            <p className="eyebrow"><span /> Rooted in Gujarat. Supplying India.</p>
            <h2 id="reach-title">Jamnagar is home.<br />India is our marketplace.</h2>
            <p>Based in Jamnagar, Gujarat, VS Enterprise supplies businesses across India.</p>
          </div>
          <a className="reach-link" href="#products">View our product range <ArrowRight aria-hidden="true" /></a>
        </div>
      </section>

      <section aria-labelledby="contact-title" className="contact-section section-space" id="contact">
        <div className="contact-inner page-width">
          <div className="contact-heading">
            <p className="eyebrow"><span /> Contact VS Enterprise</p>
            <h2 id="contact-title">Let’s talk about<br />your requirements.</h2>
            <p>Reach us directly for product and business enquiries.</p>
          </div>
          <div className="contact-details">
            <a className="contact-row" href="mailto:vsenterprise592@gmail.com">
              <span className="contact-icon"><Mail aria-hidden="true" /></span>
              <span className="contact-copy"><span>Email</span><strong>vsenterprise592@gmail.com</strong></span>
              <ArrowUpRight aria-hidden="true" className="contact-arrow" />
            </a>
            <a className="contact-row" href="tel:+919429271236">
              <span className="contact-icon"><Phone aria-hidden="true" /></span>
              <span className="contact-copy"><span>Hitendra Hindocha</span><strong>+91 94292 71236</strong></span>
              <ArrowUpRight aria-hidden="true" className="contact-arrow" />
            </a>
            <a className="contact-row" href="tel:+919558782550">
              <span className="contact-icon"><Phone aria-hidden="true" /></span>
              <span className="contact-copy"><span>Smit Hindocha</span><strong>+91 95587 82550</strong></span>
              <ArrowUpRight aria-hidden="true" className="contact-arrow" />
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a aria-label="VS Enterprise home" className="brand-lockup footer-brand" href="#home">
            <span className="brand-mark" aria-hidden="true">VS</span>
            <span className="brand-name">VS <span>Enterprise</span></span>
          </a>
          <p>Industrial fasteners &amp; components</p>
          <p>Jamnagar, Gujarat · Supplying businesses across India</p>
          <a className="back-to-top" href="#home">Back to top <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </footer>
    </main>
  );
}
