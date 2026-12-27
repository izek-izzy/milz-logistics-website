import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { clientTypes, industries } from "../data/siteData.js";

export default function Industries() {
  return (
    <section id="industries" className="section-space bg-navy-950 text-white">
      <div className="section-wrap">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow !text-amber-400">Who we serve</span>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-[-0.04em] sm:text-4xl">
              Sector-aware logistics for the cargo that matters.
            </h2>
          </div>
          <p className="max-w-lg text-sm leading-7 text-slate-300">
            Different industries have different cargo, customs and transport needs. Our coordination is shaped around your freight and the way your business moves.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map(({ name, detail, icon: Icon }) => (
            <article
              key={name}
              className="rounded-2xl border border-white/10 bg-white/[0.05] p-5 transition hover:-translate-y-1 hover:border-amber-400/50 hover:bg-white/[0.08]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-navy-950">
                <Icon size={21} />
              </span>
              <h3 className="mt-5 font-display text-lg font-extrabold">{name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">{detail}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-center">
            <h3 className="shrink-0 text-xs font-extrabold uppercase tracking-[0.15em] text-slate-300">
              Target clients & partners
            </h3>
            <div className="flex flex-wrap gap-2">
              {clientTypes.map((client) => (
                <span
                  key={client}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-slate-200"
                >
                  {client}
                </span>
              ))}
            </div>
            <Link to="/contact" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200">
              Work with us <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
