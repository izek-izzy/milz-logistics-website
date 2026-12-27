import { ArrowRight, Boxes, MapPinned, Target } from "lucide-react";
import { Link } from "react-router-dom";
import Hero from "../components/Hero.jsx";
import { company } from "../data/siteData.js";

const pages = [
  {
    title: "About Milz",
    description: "Get to know our vision, mission and approach to dependable logistics.",
    href: "/about",
    icon: Target,
  },
  {
    title: "Our services",
    description: "Explore clearing, forwarding and cargo coordination services.",
    href: "/services",
    icon: Boxes,
  },
  {
    title: "Border coverage",
    description: "Find the Zambian border posts and regional corridors we target.",
    href: "/borders",
    icon: MapPinned,
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      <section id="explore" className="section-space bg-white">
        <div className="section-wrap">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <span className="eyebrow">Milz Logistics Limited</span>
              <h2 className="section-title mt-4">A trusted partner for every stage of the journey.</h2>
            </div>
            <div>
              <p className="text-base leading-7 text-slate-600">
                We’re a Zambian clearing, forwarding and logistics company focused on compliant cargo movement, clear communication and dependable coordination across regional trade corridors.
              </p>
              <p className="mt-3 text-sm font-bold text-navy-900">{company.subTagline}</p>
            </div>
          </div>

          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {pages.map(({ title, description, href, icon: Icon }) => (
              <Link
                key={title}
                to={href}
                className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-200 hover:-translate-y-1 hover:border-amber-300 hover:bg-white hover:shadow-card sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-amber-400">
                  <Icon size={22} />
                </span>
                <h3 className="mt-5 flex items-center justify-between font-display text-lg font-extrabold text-navy-900">
                  {title}
                  <ArrowRight size={18} className="text-amber-700 transition-transform group-hover:translate-x-1" />
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-navy-900 px-6 py-7 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <h3 className="font-display text-xl font-extrabold">Have cargo to move?</h3>
              <p className="mt-1 text-sm text-slate-300">Tell us about your shipment and request a quote.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                to="/industries"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-bold transition hover:bg-white/10"
              >
                Industries we serve
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-extrabold text-navy-950 transition hover:bg-amber-300"
              >
                Request a quote <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
