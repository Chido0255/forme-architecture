import { useState, type FormEvent } from "react";
import Reveal from "../components/Reveal";

const projectTypes = [
  "Residential Architecture",
  "Interior Design",
  "Commercial Space",
  "Renovation / Redesign",
  "Spatial Consultation",
  "Not sure yet",
];

const budgets = [
  "Under £50k",
  "£50k – £150k",
  "£150k – £400k",
  "£400k – £1m",
  "£1m+",
  "Prefer to discuss",
];

const contactMethods = ["Email", "Phone", "Video call", "In person"];

interface FormState {
  name: string;
  email: string;
  projectType: string;
  budget: string;
  method: string;
  description: string;
}

const initial: FormState = {
  name: "",
  email: "",
  projectType: "Residential Architecture",
  budget: "Prefer to discuss",
  method: "Email",
  description: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address.";
    if (form.description.trim().length < 20) e.description = "A sentence or two helps us prepare — at least 20 characters.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = (ev: FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;
    // Demonstration only — no transmission or storage.
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputCls = (hasError?: string) =>
    `w-full border bg-ivory px-4 py-3.5 text-[15px] text-charcoal placeholder:text-charcoal/35 outline-none transition focus:border-charcoal ${
      hasError ? "border-red-800/60" : "border-charcoal/20"
    }`;

  if (submitted) {
    return (
      <main className="pt-28 md:pt-36">
        <div className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10">
          <Reveal>
            <div className="mx-auto max-w-2xl border border-charcoal/15 bg-ivory-2/60 p-10 text-center md:p-16">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-charcoal font-serif text-2xl text-ivory">
                ✓
              </span>
              <h1 className="mt-8 font-serif text-4xl font-light">Thank you, {form.name.split(" ")[0]}.</h1>
              <p className="mt-4 text-[15px] leading-[1.8] text-charcoal/70">
                Your demonstration enquiry has been received. In a live studio, we would reply within two working days via {form.method.toLowerCase()} to discuss your{" "}
                {form.projectType.toLowerCase()} project.
              </p>
              <div className="mx-auto mt-8 max-w-md border border-charcoal/15 bg-ivory p-5 text-left text-sm">
                <p className="text-[11px] uppercase tracking-[0.18em] text-taupe">Demonstration notice</p>
                <p className="mt-2 leading-relaxed text-charcoal/65">
                  This form is a design demonstration. No information was transmitted, stored or shared. Please do not enter sensitive personal data.
                </p>
              </div>
              <button
                onClick={() => {
                  setForm(initial);
                  setSubmitted(false);
                }}
                className="mt-8 border border-charcoal px-8 py-3.5 text-[12px] uppercase tracking-[0.2em] transition hover:bg-charcoal hover:text-ivory"
              >
                Submit another enquiry
              </button>
            </div>
          </Reveal>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-28 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Contact</p>
          <h1 className="mt-4 max-w-3xl font-serif text-5xl font-light leading-[1.02] md:text-7xl">
            Request a consultation.
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-charcoal/70">
            Tell us about your project in your own words. A consultation is a conversation — the more honest the brief, the better the advice.
          </p>
        </Reveal>

        <div className="mt-6 border border-wood/40 bg-sand/40 px-5 py-4 text-sm leading-relaxed text-charcoal/75">
          <strong className="font-medium">Demonstration form.</strong> This page demonstrates the enquiry experience only. Submissions are not transmitted or stored — please do not enter sensitive personal information.
        </div>

        <div className="grid gap-12 pb-24 pt-12 lg:grid-cols-12">
          {/* Form */}
          <Reveal className="lg:col-span-7">
            <form onSubmit={onSubmit} noValidate className="space-y-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-taupe">
                    Full name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => set("name", e.target.value)}
                    placeholder="Your name"
                    className={inputCls(errors.name)}
                    autoComplete="name"
                  />
                  {errors.name && <p className="mt-2 text-xs text-red-800">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="email" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-taupe">
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => set("email", e.target.value)}
                    placeholder="you@example.com"
                    className={inputCls(errors.email)}
                    autoComplete="email"
                  />
                  {errors.email && <p className="mt-2 text-xs text-red-800">{errors.email}</p>}
                </div>
              </div>

              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label htmlFor="ptype" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-taupe">
                    Project type
                  </label>
                  <select id="ptype" value={form.projectType} onChange={(e) => set("projectType", e.target.value)} className={inputCls()}>
                    {projectTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-taupe">
                    Budget range
                  </label>
                  <select id="budget" value={form.budget} onChange={(e) => set("budget", e.target.value)} className={inputCls()}>
                    {budgets.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="mb-3 text-[11px] uppercase tracking-[0.18em] text-taupe">Preferred contact method</legend>
                <div className="flex flex-wrap gap-2">
                  {contactMethods.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => set("method", m)}
                      className={`border px-5 py-2.5 text-[12px] uppercase tracking-[0.14em] transition ${
                        form.method === m
                          ? "border-charcoal bg-charcoal text-ivory"
                          : "border-charcoal/20 text-charcoal/70 hover:border-charcoal"
                      }`}
                      aria-pressed={form.method === m}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label htmlFor="desc" className="mb-2 block text-[11px] uppercase tracking-[0.18em] text-taupe">
                  About your project *
                </label>
                <textarea
                  id="desc"
                  value={form.description}
                  onChange={(e) => set("description", e.target.value)}
                  placeholder="Where is the site? What are you hoping the space will do? Any constraints — budget, timing, planning — are useful to know."
                  rows={6}
                  className={`${inputCls(errors.description)} resize-y`}
                />
                {errors.description && <p className="mt-2 text-xs text-red-800">{errors.description}</p>}
                <p className="mt-2 text-right text-[11px] text-taupe">{form.description.length} characters</p>
              </div>

              <button
                type="submit"
                className="w-full bg-charcoal px-8 py-5 text-[13px] uppercase tracking-[0.22em] text-ivory transition hover:bg-charcoal-2 sm:w-auto sm:px-14"
              >
                Send Enquiry →
              </button>
              <p className="text-xs leading-relaxed text-charcoal/50">
                By submitting, you acknowledge this is a demonstration and that no data will be transmitted or stored.
              </p>
            </form>
          </Reveal>

          {/* Side info */}
          <div className="lg:col-span-5">
            <Reveal delay={1}>
              <div className="space-y-6">
                <div className="border border-charcoal/15 bg-ivory-2/50 p-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">What happens next</p>
                  <ol className="mt-5 space-y-4">
                    {[
                      "We reply within two working days to arrange a conversation.",
                      "A senior designer joins the call — no sales team, no hand-offs.",
                      "You receive a written summary with honest next steps and fees.",
                    ].map((s, i) => (
                      <li key={i} className="flex gap-4 text-sm leading-relaxed text-charcoal/75">
                        <span className="font-serif italic text-taupe">0{i + 1}</span> {s}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="border border-charcoal/15 p-8">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">Studio</p>
                  <address className="mt-4 space-y-2 text-sm not-italic leading-relaxed text-charcoal/70">
                    <p>FORME — Conceptual Practice</p>
                    <p>By appointment only</p>
                    <p>studio@forme.example</p>
                  </address>
                  <p className="mt-5 border-t border-charcoal/10 pt-5 text-xs leading-relaxed text-charcoal/55">
                    All contact details on this site are illustrative. FORME is a fictional studio created as a design concept.
                  </p>
                </div>
                <div className="img-zoom overflow-hidden">
                  <img
                    src="https://images.pexels.com/photos/6615239/pexels-photo-6615239.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                    alt="Architectural drawings and tools on a studio desk"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </main>
  );
}
