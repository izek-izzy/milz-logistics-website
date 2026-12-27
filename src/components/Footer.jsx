import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { company, navigation } from "../data/siteData.js";

export default function Footer() {
  return (
    <footer className="bg-[#061222] text-white">
      <div className="section-wrap py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.75fr_1fr]">
          <div>
            <Link to="/" aria-label={`${company.name} home`} className="inline-flex items-center gap-3">
              <img
                src={`${import.meta.env.BASE_URL}milz-logo-new.jpg`}
                alt={`${company.name} logo`}
                className="h-16 w-16 rounded-lg object-cover"
              />
              <span className="font-display text-sm font-extrabold leading-tight">
                MILZ LOGISTICS
                <span className="block text-[10px] font-semibold tracking-[0.12em] text-slate-400">
                  LIMITED
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">{company.tagline}</p>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.15em] text-amber-300">Quick links</h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="text-sm text-slate-300 transition hover:text-white">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.15em] text-amber-300">Get in touch</h2>
            <div className="mt-5 space-y-3">
              <a href={`tel:${company.phoneLink}`} className="flex items-start gap-3 text-sm text-slate-300 hover:text-white">
                <Phone size={16} className="mt-0.5 shrink-0 text-amber-300" /> {company.phone}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-start gap-3 break-all text-sm text-slate-300 hover:text-white">
                <Mail size={16} className="mt-0.5 shrink-0 text-amber-300" /> {company.email}
              </a>
              <p className="flex items-start gap-3 text-sm text-slate-300">
                <MapPin size={16} className="mt-0.5 shrink-0 text-amber-300" /> {company.base}
              </p>
            </div>
            <Link to="/contact" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-300 hover:text-amber-200">
              Request a quote <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <Link to="/" className="w-fit hover:text-slate-300">Back to home ↑</Link>
        </div>
      </div>
    </footer>
  );
}
