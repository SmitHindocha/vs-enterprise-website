import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, Menu, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { businessHours, companyRegistration, formatBusinessTime } from "@/lib/site-content";

const navigation = [
  { label: "Home", to: "/" as const },
  { label: "Products", to: "/products" as const },
  { label: "About us", to: "/about" as const },
  { label: "Contact", to: "/contact" as const },
];

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner page-width">
          <Link aria-label="VS Enterprise home" className="brand-lockup" onClick={closeMenu} to="/">
            <span aria-hidden="true" className="brand-mark">VS</span>
            <span className="brand-name">VS <span>Enterprise</span></span>
          </Link>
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
            {navigation.map((item) => (
              <Link
                activeOptions={{ exact: item.to === "/" }}
                activeProps={{ className: "is-active" }}
                key={item.to}
                onClick={closeMenu}
                to={item.to}
              >
                {item.label}
              </Link>
            ))}
            <Button asChild className="nav-cta" size="sm">
              <Link onClick={closeMenu} to="/products">Explore products <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </nav>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-inner page-width">
          <div className="footer-main">
            <div className="footer-company">
              <Link aria-label="VS Enterprise home" className="brand-lockup footer-brand" to="/">
                <span aria-hidden="true" className="brand-mark">VS</span>
                <span className="brand-name">VS <span>Enterprise</span></span>
              </Link>
              <p>Industrial fasteners &amp; components</p>
              <p>Jamnagar, Gujarat · Supplying businesses across India</p>
            </div>
            <div aria-label="Contact details" className="footer-contact">
              <span className="footer-section-title">Contact</span>
              <a className="footer-contact-link" href="mailto:vsenterprise592@gmail.com">
                <Mail aria-hidden="true" />
                <span>vsenterprise592@gmail.com</span>
              </a>
              <a className="footer-contact-link" href="tel:+919429271236">
                <Phone aria-hidden="true" />
                <span><span className="footer-contact-name">Hitendra Hindocha</span><strong>+91 94292 71236</strong></span>
              </a>
              <a className="footer-contact-link" href="tel:+919558782550">
                <Phone aria-hidden="true" />
                <span><span className="footer-contact-name">Smit Hindocha</span><strong>+91 95587 82550</strong></span>
              </a>
            </div>
            <div className="footer-hours">
              <span className="footer-section-title">Working hours</span>
              <span>{businessHours.days.start} – {businessHours.days.end}</span>
              <span>{formatBusinessTime(businessHours.opensAt)} – {formatBusinessTime(businessHours.closesAt)}</span>
              <span>{businessHours.closedDay}: Closed</span>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-registration">
              <span className="footer-section-title">Business registration</span>
              <p className="registration-line">{companyRegistration}</p>
            </div>
            <Link className="back-to-top" to="/">Back to home <ArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </footer>
    </>
  );
}