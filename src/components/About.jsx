import { Eye, Target } from "lucide-react";

const principles = [
  {
    title: "Our vision",
    icon: Eye,
    text: "To become one of Zambia’s leading and most trusted clearing, forwarding and logistics companies, recognised for operational excellence, integrity and outstanding service.",
  },
  {
    title: "Our mission",
    icon: Target,
    text: "To provide dependable, cost-effective and compliant logistics services that facilitate the smooth movement of cargo across Zambia’s borders and international trade corridors.",
  },
];

export default function About() {
  return (
    <section className="section-space bg-white">
      <div className="section-wrap">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <span className="eyebrow">Who we are</span>
            <h2 className="section-title mt-4">
              Clear the complexity.
              <span className="block text-amber-600">Keep trade moving.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-slate-600">
              Milz Logistics Limited is a Zambian-based clearing, forwarding and logistics company built to support businesses engaged in local, regional and international trade.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              From customs documentation to cross-border transport coordination, we bring a practical, responsive approach to cargo movement. Time, compliance, cargo safety and cost efficiency guide every engagement.
            </p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Professional documentation", "Regulatory compliance", "Dependable coordination"].map((item) => (
                <span key={item} className="rounded-full bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-700">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {principles.map(({ title, icon: Icon, text }) => (
              <article
                key={title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-200 hover:-translate-y-1 hover:border-amber-300 hover:shadow-card sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-amber-400">
                  <Icon size={22} />
                </span>
                <h3 className="mt-6 font-display text-xl font-extrabold capitalize text-navy-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{text}</p>
              </article>
            ))}
            <div className="relative overflow-hidden rounded-2xl bg-navy-900 p-6 text-white sm:col-span-2 sm:p-7">
              <div className="absolute -right-8 -top-14 h-48 w-48 rounded-full border-[28px] border-white/5" />
              <p className="relative max-w-xl font-display text-lg font-bold leading-8">
                “{`Connecting Businesses. Simplifying Trade. Delivering Beyond Borders.`}”
              </p>
              <span className="relative mt-3 block text-xs font-bold uppercase tracking-[0.14em] text-amber-300">
                The Milz Logistics promise
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
