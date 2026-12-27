import {
  ArrowDownToLine,
  Boxes,
  Container,
  Factory,
  Fuel,
  Mountain,
  PackageCheck,
  Sprout,
  Truck,
} from "lucide-react";

export const company = {
  name: "Milz Logistics Limited",
  shortName: "Milz Logistics",
  tagline: "Your Trusted Partner in Clearing, Forwarding and Logistics.",
  subTagline: "Connecting Businesses. Simplifying Trade. Delivering Beyond Borders.",
  phone: "+260 772 627 418",
  phoneLink: "+260772627418",
  email: "Milzlogisticsltdzm@gmail.com",
  base: "Zambia – Nationwide Operations",
  whatsapp: "https://wa.me/260772627418",
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Borders", href: "/borders" },
  { label: "Industries", href: "/industries" },
  { label: "Contact", href: "/contact" },
];

export const services = [
  {
    title: "Import Clearing",
    icon: ArrowDownToLine,
    description: "Clearance support for goods entering Zambia, handled with care from documentation through cargo release.",
    bullets: ["Customs entries & documentation", "Inspection and release follow-ups"],
  },
  {
    title: "Export Clearing",
    icon: PackageCheck,
    description: "Export customs coordination to move Zambian goods into regional and international markets.",
    bullets: ["Declarations, permits & certificates", "Mineral and agricultural exports"],
  },
  {
    title: "Transit Cargo",
    icon: Truck,
    description: "Dependable coordination for cargo passing through Zambia to neighbouring countries and beyond.",
    bullets: ["Transit and bonded cargo support", "Border-to-border coordination"],
  },
  {
    title: "Copper & Minerals",
    icon: Mountain,
    description: "Specialist clearing and forwarding coordination for copper, concentrates and other mining products.",
    bullets: ["Mineral export documentation", "Inspection and border arrangements"],
  },
  {
    title: "Petroleum & Oil",
    icon: Fuel,
    description: "Logistics coordination for fuel suppliers, oil marketers and petroleum transport operators.",
    bullets: ["Fuel tanker transit support", "Regulatory and movement coordination"],
  },
  {
    title: "Containerised Cargo",
    icon: Container,
    description: "Container clearing and movement coordination across Zambia’s international trade corridors.",
    bullets: ["Import, export & container tracking", "Shipping line and delivery liaison"],
  },
];

export const borderPosts = [
  { name: "Chirundu", country: "Zimbabwe" },
  { name: "Livingstone", country: "Zimbabwe" },
  { name: "Victoria Falls", country: "Zimbabwe" },
  { name: "Kanyemba", country: "Zimbabwe" },
  { name: "Kazungula", country: "Botswana / Zimbabwe" },
  { name: "Nakonde", country: "Tanzania" },
  { name: "Tunduma", country: "Tanzania" },
  { name: "Kasumbalesa", country: "DRC" },
  { name: "Kipushi", country: "DRC" },
  { name: "Mokambo", country: "DRC" },
  { name: "Sakania", country: "DRC" },
  { name: "Chanida", country: "Mozambique" },
  { name: "Mwami", country: "Malawi" },
  { name: "Mchinji", country: "Malawi" },
  { name: "Jimbe", country: "Angola" },
  { name: "Chavuma", country: "Angola" },
  { name: "Katima Mulilo", country: "Namibia" },
  { name: "Sesheke", country: "Namibia" },
];

export const borderCountries = [
  "All corridors",
  "DRC",
  "Tanzania",
  "Zimbabwe",
  "Botswana",
  "Namibia",
  "Mozambique",
  "Malawi",
  "Angola",
];

export const industries = [
  {
    name: "Import & Export",
    detail: "Containerised cargo and general merchandise.",
    icon: Boxes,
  },
  {
    name: "Agriculture",
    detail: "Fertilisers, agricultural inputs and produce.",
    icon: Sprout,
  },
  {
    name: "Manufacturing",
    detail: "Machinery, raw materials and industrial supplies.",
    icon: Factory,
  },
  {
    name: "Construction",
    detail: "Building materials and heavy equipment.",
    icon: Truck,
  },
];

export const clientTypes = [
  "Mining companies",
  "Oil marketing companies",
  "Freight operators",
  "Importers & exporters",
  "Manufacturers",
  "Agricultural suppliers",
];

export const serviceOptions = [
  "Import clearing",
  "Export clearing",
  "Transit cargo management",
  "Copper & mineral logistics",
  "Petroleum & oil logistics",
  "Containerised cargo clearing",
  "Other logistics enquiry",
];

export const referralOptions = ["Facebook", "TikTok", "Referral", "Google", "Other"];
