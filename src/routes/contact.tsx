import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone } from "lucide-react";

import { SiteLayout } from "@/components/site-layout";
import { businessHours } from "@/lib/site-content";

function formatBusinessTime({ hour, minute }: { hour: number; minute: number }) {
  const period = hour < 12 ? "AM" : "PM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${String(minute).padStart(2, "0")} ${period}`;
}

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | VS Enterprise" },
      {
        name: "description",
        content:
          "Contact VS Enterprise in Jamnagar, Gujarat, for enquiries about MS and Brass industrial components supplied across India.",
      },
      { property: "og:title", content: "Contact VS Enterprise" },
      {
        property: "og:description",
        content: "Reach VS Enterprise by email or phone for product and business enquiries.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <main>
        <section aria-labelledby="contact-title" className="interior-heading">
          <div className="page-width interior-heading-grid">
            <div>
              <p className="interior-kicker">Contact VS Enterprise</p>
              <h1 id="contact-title">Let’s talk about your requirements.</h1>
            </div>
            <p>Reach us directly for product and business enquiries. We supply businesses across India from Jamnagar, Gujarat.</p>
          </div>
        </section>
        <section className="interior-content page-width contact-page">
          <div className="contact-heading">
            <p className="eyebrow"><span /> Here to help</p>
            <h2>Tell us what your business needs.</h2>
            <p>For Nuts, Washers, Valve Pins, Dust Caps, Bolts, Screws, Electrical Pins or customized metal products, get in touch with our team.</p>
            <p className="contact-location"><MapPin aria-hidden="true" /> Jamnagar, Gujarat · Supplying across India</p>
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
            <div className="contact-row hours-row">
              <span className="contact-icon"><Clock3 aria-hidden="true" /></span>
              <span className="contact-copy">
                <span>Working hours</span>
                <strong>{businessHours.days.start} – {businessHours.days.end}</strong>
                <span>{formatBusinessTime(businessHours.opensAt)} – {formatBusinessTime(businessHours.closesAt)}</span>
              </span>
            </div>
          </div>
        </section>
      </main>
    </SiteLayout>
  );
}