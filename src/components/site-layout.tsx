import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";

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
          <Link aria-label="VS Enterprise home" className="brand-lockup footer-brand" to="/">
            <span aria-hidden="true" className="brand-mark">VS</span>
            <span className="brand-name">VS <span>Enterprise</span></span>
          </Link>
          <p>Industrial fasteners &amp; components</p>
          <p>Jamnagar, Gujarat · Supplying businesses across India</p>
          <div className="footer-hours">
            <span className="footer-hours-title">Working hours</span>
            <span>{businessHours.days.start} – {businessHours.days.end} · {formatBusinessTime(businessHours.opensAt)} – {formatBusinessTime(businessHours.closesAt)}</span>
            <span>{businessHours.closedDay}: Closed</span>
          </div>
          <Link className="back-to-top" to="/">Back to home <ArrowUpRight aria-hidden="true" /></Link>
          <p className="registration-line footer-registration">{companyRegistration}</p>
        </div>
      </footer>
    </>
  );
}