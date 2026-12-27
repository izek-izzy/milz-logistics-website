import { useState } from "react";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { company, referralOptions, serviceOptions } from "../data/siteData.js";

const initialForm = {
  fullName: "",
  business: "",
  service: "",
  corridor: "",
  cargo: "",
  contact: "",
  referral: "",
};

function ContactDetail({ icon: Icon, label, value, href }) {
  const content = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-300">
        <Icon size={20} />
      </span>
      <span>
        <span className="block text-xs font-bold uppercase tracking-[0.12em] text-slate-400">{label}</span>
        <span className="mt-1 block break-words text-sm font-semibold text-white">{value}</span>
      </span>
    </>
  );

  return href ? (
    <a href={href} className="flex items-center gap-3 transition hover:opacity-80">{content}</a>
  ) : (
    <div className="flex items-center gap-3">{content}</div>
  );
}

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const message = [
      "Hello Milz Logistics, I would like to request a logistics quote.",
      `Name: ${form.fullName}`,
      `Company: ${form.business || "Not provided"}`,
      `Service: ${form.service}`,
      `Border / corridor: ${form.corridor || "Not specified"}`,
      `Cargo: ${form.cargo}`,
      `My contact: ${form.contact}`,
      `How I heard about Milz: ${form.referral}`,
    ].join("\n");
    setWhatsappUrl(`${company.whatsapp}?text=${encodeURIComponent(message)}`);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section-space bg-slate-50">
      <div className="section-wrap">
        <div className="max-w-2xl">
          <span className="eyebrow">Let’s get moving</span>
          <h2 className="section-title mt-4">Tell us what you need to move.</h2>
          <p className="mt-4 text-base leading-7 text-slate-600">
            Share a few details and our team can follow up. Your enquiry stays on this page until you choose to send it through WhatsApp.
          </p>
        </div>

        <div className="mt-9 grid overflow-hidden rounded-3xl bg-navy-900 shadow-card lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="relative overflow-hidden p-7 text-white sm:p-9 lg:p-10">
            <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full border-[35px] border-white/[0.04]" />
            <div className="relative">
              <span className="text-xs font-extrabold uppercase tracking-[0.15em] text-amber-300">Contact our team</span>
              <h3 className="mt-4 font-display text-2xl font-extrabold">Here to help your cargo move.</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Speak with us about customs requirements, cargo coordination and your preferred trade corridor.
              </p>
              <div className="mt-8 space-y-5">
                <ContactDetail icon={Phone} label="Phone / WhatsApp" value={company.phone} href={`tel:${company.phoneLink}`} />
                <ContactDetail icon={Mail} label="Email" value={company.email} href={`mailto:${company.email}`} />
                <ContactDetail icon={MapPin} label="Operational base" value={company.base} />
              </div>
              <a
                href={company.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-bold transition hover:border-amber-300 hover:bg-white/10"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </a>
            </div>
          </aside>

          <div className="bg-white p-6 sm:p-9 lg:p-10">
            {submitted ? (
              <div className="flex min-h-[480px] flex-col items-start justify-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                  <CheckCircle2 size={30} />
                </span>
                <h3 className="mt-6 font-display text-2xl font-extrabold text-navy-900">Your quote details are ready.</h3>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-600">
                  We’ve prepared your enquiry. Choose WhatsApp below to send it directly to the Milz Logistics team.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-navy-950 transition hover:bg-amber-300"
                >
                  <MessageCircle size={18} />
                  Send enquiry on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm(initialForm);
                  }}
                  className="mt-4 text-sm font-bold text-slate-500 underline decoration-slate-300 underline-offset-4 hover:text-navy-900"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-bold text-slate-700">
                    Full name <span className="text-amber-700">*</span>
                    <input className="form-control mt-2 text-sm font-normal" name="fullName" autoComplete="name" value={form.fullName} onChange={updateField} placeholder="Your name" required />
                  </label>
                  <label className="block text-sm font-bold text-slate-700">
                    Company
                    <input className="form-control mt-2 text-sm font-normal" name="business" autoComplete="organization" value={form.business} onChange={updateField} placeholder="Company name (optional)" />
                  </label>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-bold text-slate-700">
                    Service type <span className="text-amber-700">*</span>
                    <select className="form-control mt-2 text-sm font-normal" name="service" value={form.service} onChange={updateField} required>
                      <option value="" disabled>Select a service</option>
                      {serviceOptions.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                  <label className="block text-sm font-bold text-slate-700">
                    Border / corridor
                    <input className="form-control mt-2 text-sm font-normal" name="corridor" value={form.corridor} onChange={updateField} placeholder="e.g. Nakonde, Tanzania" />
                  </label>
                </div>
                <label className="block text-sm font-bold text-slate-700">
                  Cargo description <span className="text-amber-700">*</span>
                  <textarea className="form-control mt-2 min-h-[94px] resize-y text-sm font-normal" name="cargo" value={form.cargo} onChange={updateField} placeholder="What are you moving?" required />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-bold text-slate-700">
                    Phone or email <span className="text-amber-700">*</span>
                    <input className="form-control mt-2 text-sm font-normal" name="contact" autoComplete="email" value={form.contact} onChange={updateField} placeholder="How can we reach you?" required />
                  </label>
                  <label className="block text-sm font-bold text-slate-700">
                    How did you hear about us? <span className="text-amber-700">*</span>
                    <select className="form-control mt-2 text-sm font-normal" name="referral" value={form.referral} onChange={updateField} required>
                      <option value="" disabled>Select an option</option>
                      {referralOptions.map((option) => <option key={option}>{option}</option>)}
                    </select>
                  </label>
                </div>
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-amber-400 px-5 py-4 text-sm font-extrabold text-navy-950 transition hover:bg-amber-300 sm:w-auto"
                >
                  Prepare my quote request
                  <Send size={17} />
                </button>
                <p className="text-xs leading-5 text-slate-500">
                  No backend required. Your information is only shared if you choose to open WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
