import { ArrowDown, ArrowRight, BadgeCheck, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { company } from "../data/siteData.js";

const proofPoints = [
  { icon: Truck, title: "Nationwide", detail: "Border coverage" },
  { icon: ArrowRight, title: "Import · Export", detail: "Transit corridors" },
  { icon: ShieldCheck, title: "Compliance", detail: "Handled with care" },
];

export default function Hero() {
  return (
    <section id="home" className="hero-grid relative isolate overflow-hidden text-white">
      <div className="absolute -right-36 top-12 -z-10 h-[30rem] w-[30rem] rounded-full border border-white/10" />
      <div className="absolute -right-16 top-28 -z-10 h-[21rem] w-[21rem] rounded-full border border-amber-300/20" />
      <div className="section-wrap relative flex min-h-[660px] flex-col justify-center pb-24 pt-20 lg:min-h-[690px]">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.13em] text-amber-300 backdrop-blur-sm">
            <BadgeCheck size={15} />
            Your Zambian trade corridor partner
          </span>
          <h1 className="mt-7 max-w-[800px] font-display text-4xl font-extrabold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-[4.3rem]">
            Moving your cargo.
            <span className="block text-amber-400">Moving business forward.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg sm:leading-8">
            {company.tagline} We coordinate compliant clearing and dependable freight movement across Zambia and the region—so your cargo keeps moving.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-amber-400 px-6 py-4 font-extrabold text-navy-950 transition hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Request a Quote
              <ArrowRight size={18} />
            </Link>
            <a
              href={company.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-4 font-bold text-white transition hover:bg-white/20"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </a>
          </div>
          <div className="mt-16 grid max-w-3xl grid-cols-1 gap-4 border-t border-white/20 pt-6 sm:grid-cols-3 sm:gap-0">
            {proofPoints.map(({ icon: Icon, title, detail }, index) => (
              <div
                key={title}
                className={`flex items-center gap-3 ${index > 0 ? "sm:border-l sm:border-white/20 sm:pl-6" : ""}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-amber-300">
                  <Icon size={19} />
                </span>
                <span>
                  <span className="block text-sm font-bold">{title}</span>
                  <span className="mt-0.5 block text-xs text-slate-300">{detail}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
        <a
          href="#explore"
          aria-label="Explore the website"
          className="absolute bottom-8 right-0 hidden h-12 w-12 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-amber-400 hover:text-amber-300 lg:flex"
        >
          <ArrowDown size={20} />
        </a>
      </div>
    </section>
  );
}
