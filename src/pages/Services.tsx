import { useState } from "react";
import Reveal from "../components/Reveal";
import type { Page } from "../App";

interface ServicesProps {
  onNavigate: (p: Page) => void;
}

const services = [
  {
    n: "01",
    title: "Residential Architecture",
    img: "https://images.pexels.com/photos/36394726/pexels-photo-36394726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    summary: "Houses and retreats designed around daily ritual, light and landscape.",
    detail:
      "From first site study to construction drawings, we design homes that are specific to their place and their people. The service includes concept design, planning coordination, technical documentation and site supervision — one continuous line of thought from sketch to keys.",
    includes: ["Site & solar analysis", "Concept and developed design", "Planning & approvals support", "Technical drawings & specifications", "Site supervision"],
  },
  {
    n: "02",
    title: "Interior Design",
    img: "https://images.pexels.com/photos/8092165/pexels-photo-8092165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    summary: "Complete interiors — architecture, joinery, furniture and material palettes.",
    detail:
      "We design interiors as architecture at a smaller scale: fixed joinery, lighting, furniture and finishes resolved as one composition. The result is a room that feels complete without depending on decoration to hold it together.",
    includes: ["Interior architecture & joinery", "Material & colour palettes", "Bespoke furniture design", "Lighting design", "FF&E procurement & styling"],
  },
  {
    n: "03",
    title: "Commercial Spaces",
    img: "https://images.pexels.com/photos/18587791/pexels-photo-18587791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    summary: "Workplaces, hospitality and civic rooms with a clear point of view.",
    detail:
      "Commercial space should express what an organisation values. We design workplaces that support focus and encounter, hospitality that feels calm rather than themed, and civic rooms that welcome everyone. Strategy, space planning and design are handled together.",
    includes: ["Workplace strategy & space planning", "Hospitality & retail design", "Brand-aligned material direction", "Fit-out documentation", "Phased delivery support"],
  },
  {
    n: "04",
    title: "Renovation & Redesign",
    img: "https://images.pexels.com/photos/8146213/pexels-photo-8146213.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    summary: "Reworking existing buildings with surgical clarity and respect.",
    detail:
      "The most sustainable building is the one that already exists. We assess what is worth keeping, what needs to change, and what can be removed entirely. Renovation projects are often our most inventive — working with constraint as a design material.",
    includes: ["Building assessment & audit", "Re-planning & extension design", "Heritage-sensitive repair", "Material reuse strategy", "Staged renovation phasing"],
  },
  {
    n: "05",
    title: "Spatial Consultation",
    img: "https://images.pexels.com/photos/9617889/pexels-photo-9617889.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    summary: "Focused, senior advice on layout, light and material — without a full commission.",
    detail:
      "Sometimes you need an expert eye, not a full redesign. Our consultation service provides a structured session — on site or online — covering layout, daylight, material choices and next steps. You leave with a clear written summary and a prioritised plan.",
    includes: ["Half-day or full-day session", "Site walkthrough & analysis", "Layout and light recommendations", "Material direction", "Written action summary"],
  },
];

export default function Services({ onNavigate }: ServicesProps) {
  const [open, setOpen] = useState<string | null>("01");

  return (
    <main className="pt-28 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Services</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl font-light leading-[1.02] md:text-7xl">
            What we do, <em className="italic">well.</em>
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-charcoal/70">
            Five services, one standard. Each is led by a senior designer and delivered as a complete, buildable proposition — never a mood board and a hope.
          </p>
        </Reveal>

        <div className="mt-14 pb-20">
          {services.map((s) => {
            const isOpen = open === s.n;
            return (
              <Reveal key={s.n}>
                <div className="border-t border-charcoal/15 last:border-b">
                  <button
                    onClick={() => setOpen(isOpen ? null : s.n)}
                    className="flex w-full items-center justify-between gap-6 py-7 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-baseline gap-5 md:gap-8">
                      <span className="font-serif text-sm italic text-taupe">{s.n}</span>
                      <span>
                        <span className="block font-serif text-2xl font-light md:text-4xl">{s.title}</span>
                        <span className="mt-1 block text-sm text-charcoal/60">{s.summary}</span>
                      </span>
                    </span>
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center border transition ${
                        isOpen ? "rotate-45 border-charcoal bg-charcoal text-ivory" : "border-charcoal/25"
                      }`}
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  {isOpen && (
                    <div className="animate-fade grid gap-8 pb-10 md:grid-cols-12">
                      <div className="md:col-span-5">
                        <div className="img-zoom overflow-hidden">
                          <img src={s.img} alt={s.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                        </div>
                      </div>
                      <div className="md:col-span-7">
                        <p className="text-[16px] leading-[1.85] text-charcoal/75">{s.detail}</p>
                        <p className="mt-6 text-[11px] uppercase tracking-[0.2em] text-taupe">What's included</p>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {s.includes.map((inc) => (
                            <li key={inc} className="flex items-center gap-3 border border-charcoal/10 px-4 py-3 text-sm text-charcoal/75">
                              <span className="text-taupe">—</span> {inc}
                            </li>
                          ))}
                        </ul>
                        <button
                          onClick={() => onNavigate("contact")}
                          className="mt-7 bg-charcoal px-7 py-3.5 text-[12px] uppercase tracking-[0.2em] text-ivory transition hover:bg-charcoal-2"
                        >
                          Enquire about this service →
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Engagement note */}
        <Reveal>
          <div className="mb-24 grid gap-px overflow-hidden border border-charcoal/15 bg-charcoal/10 md:grid-cols-3">
            {[
              ["How we charge", "Fixed-fee stages agreed in advance. No hourly drift, no surprise extras — you approve each stage before we proceed."],
              ["Who you work with", "The senior designer you meet is the designer who draws your project. We do not hand off to juniors."],
              ["Where we work", "We take on a small number of commissions each year, in the region and — for the right project — further afield."],
            ].map(([t, d]) => (
              <div key={t} className="bg-ivory p-8">
                <h3 className="font-serif text-xl font-light">{t}</h3>
                <p className="mt-3 text-sm leading-[1.75] text-charcoal/70">{d}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </main>
  );
}
