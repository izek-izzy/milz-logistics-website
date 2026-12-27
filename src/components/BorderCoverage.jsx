import { useMemo, useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { borderCountries, borderPosts } from "../data/siteData.js";

const matchesCountry = (item, country) => {
  if (country === "All corridors") return true;
  if (country === "Botswana") return item.country.includes("Botswana");
  if (country === "Zimbabwe") return item.country.includes("Zimbabwe");
  return item.country === country;
};

export default function BorderCoverage() {
  const [activeCountry, setActiveCountry] = useState("All corridors");
  const visiblePosts = useMemo(
    () => borderPosts.filter((post) => matchesCountry(post, activeCountry)),
    [activeCountry],
  );

  return (
    <section id="borders" className="section-space bg-white">
      <div className="section-wrap">
        <div className="grid gap-9 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="eyebrow">Regional reach</span>
            <h2 className="section-title mt-4">Connected across Zambia’s trade corridors.</h2>
          </div>
          <p className="max-w-2xl text-base leading-7 text-slate-600 lg:justify-self-end">
            We support clearing and forwarding across key border posts linking Zambia to regional and international markets. Choose a corridor to explore the network.
          </p>
        </div>

        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" aria-label="Filter border posts by country">
          {borderCountries.map((country) => (
            <button
              key={country}
              type="button"
              onClick={() => setActiveCountry(country)}
              aria-pressed={activeCountry === country}
              className={`shrink-0 rounded-full border px-4 py-2 text-xs font-bold transition ${
                activeCountry === country
                  ? "border-navy-900 bg-navy-900 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-amber-400 hover:text-navy-900"
              }`}
            >
              {country}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map(({ name, country }) => (
            <div
              key={name}
              className="flex min-h-[78px] items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 transition hover:border-amber-300 hover:bg-amber-50/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-amber-700 shadow-sm">
                  <MapPin size={18} />
                </span>
                <div>
                  <h3 className="font-bold text-navy-900">{name}</h3>
                  <p className="mt-0.5 text-xs text-slate-500">{country} corridor</p>
                </div>
              </div>
              <ArrowUpRight size={17} className="text-slate-400" />
            </div>
          ))}
        </div>
        {visiblePosts.length === 0 && (
          <p className="mt-6 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">
            No border posts are listed for this corridor yet. Contact us to discuss your route.
          </p>
        )}
        <p className="mt-5 text-xs leading-5 text-slate-500">
          Border coverage reflects Milz Logistics’ targeted trade network. Contact our team to confirm service availability for your route.
        </p>
      </div>
    </section>
  );
}
