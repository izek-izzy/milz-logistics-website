import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { company, navigation } from "../data/siteData.js";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="section-wrap flex h-[76px] items-center justify-between"
      >
        <Link to="/" onClick={closeMenu} aria-label={`${company.name} home`} className="flex items-center">
          <img
            src={`${import.meta.env.BASE_URL}milz-logo-new.jpg`}
            alt={`${company.name} logo`}
            className="h-[66px] w-[66px] rounded-lg object-cover"
          />
          <span className="ml-3 font-display text-sm font-extrabold leading-tight text-navy-900">
            MILZ LOGISTICS
            <span className="block text-[10px] font-semibold tracking-[0.12em] text-slate-500">
              LIMITED
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              end={item.href === "/"}
              className={({ isActive }) =>
                `text-sm font-semibold transition-colors hover:text-navy-900 ${
                  isActive ? "text-navy-900" : "text-slate-600"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="rounded-lg bg-amber-400 px-5 py-3 text-sm font-extrabold text-navy-950 shadow-sm transition hover:bg-amber-300"
          >
            Get a Quote
          </Link>
        </div>

        <button
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 text-navy-900 md:hidden"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white px-5 pb-5 pt-2 shadow-lg md:hidden"
        >
          <div className="mx-auto flex max-w-6xl flex-col">
            {navigation.map((item) => (
              <NavLink
                key={item.label}
                to={item.href}
                end={item.href === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `border-b border-slate-100 py-3.5 text-sm font-semibold ${
                    isActive ? "text-navy-900" : "text-slate-700"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              onClick={closeMenu}
              className="mt-4 rounded-lg bg-amber-400 px-5 py-3 text-center text-sm font-extrabold text-navy-950"
            >
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
