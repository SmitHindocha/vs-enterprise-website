export const products = [
  { number: "01", name: "Nuts" },
  { number: "02", name: "Washers" },
  { number: "03", name: "Valve Pins" },
  { number: "04", name: "Dust Caps (Tyre tube)" },
  { number: "05", name: "Bolts" },
  { number: "06", name: "Screws" },
  { number: "07", name: "Electrical Pins" },
  { number: "08", name: "Customized Metal Products" },
];

export const businessHours = {
  days: { start: "Saturday", end: "Thursday" },
  opensAt: { hour: 9, minute: 0 },
  closesAt: { hour: 19, minute: 30 },
  closedDay: "Friday",
} as const;

export const companyRegistration =
  "Registered MSME & GST Compliant Enterprise | GSTIN: 24ABZPH4510Q1Z3 | URN: UDYAM-GJ-10-0031832";

export function formatBusinessTime({ hour, minute }: { hour: number; minute: number }) {
  const period = hour < 12 ? "AM" : "PM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${String(minute).padStart(2, "0")} ${period}`;
}

export const companyIntroduction = [
  "VS Enterprise, based in Jamnagar, Gujarat, is a trusted manufacturer and supplier of high-quality MS (Mild Steel) and Brass components, catering to diverse industrial and commercial requirements across India.",
  "With expertise in manufacturing precision-engineered components such as Nuts, Washers, Valve Pins, Dust Caps, Bolts, Screws, Electrical Pins and a wide range of customized metal products, we are committed to delivering exceptional quality, consistency and reliability.",
  "Quality and durability are at the core of everything we manufacture. Our products undergo a specialized electroplating process, beginning with a copper coating followed by nickel electroplating. This multi-layer protective finish enhances surface quality, improves corrosion resistance, and provides long-lasting protection against rust and wear.",
  "Over the years, we have built strong business relationships with customers across India through our commitment to superior workmanship, dependable product quality, competitive pricing, and customer satisfaction.",
  "At VS Enterprise, we believe in building lasting partnerships by delivering products that meet industry expectations and add value to our customers' businesses.",
];