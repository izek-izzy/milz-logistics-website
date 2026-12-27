import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { services } from "../data/siteData.js";

export default function Services() {
  return (
    <section id="services" className="section-space bg-slate-50">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="eyebrow">What we do</span>
            <h2 className="section-title mt-4">Logistics expertise, built around your cargo.</h2>
          </div>
          <Link
            to="/contact"
            className="inline-flex w-fit items-center gap-2 text-sm font-extrabold text-navy-900 transition hover:text-amber-700"
          >
            Discuss your requirements <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, icon: Icon, description, bullets }, index) => (
            <article
              key={title}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-card sm:p-7"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-700 transition group-hover:bg-amber-400 group-hover:text-navy-950">
                  <Icon size={23} strokeWidth={1.8} />
                </span>
                <span className="font-display text-sm font-extrabold tracking-widest text-slate-300">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-6 font-display text-xl font-extrabold text-navy-900">{title}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{description}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                {bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2 text-xs font-medium leading-5 text-slate-600">
                    <Check size={15} className="mt-0.5 shrink-0 text-amber-600" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
