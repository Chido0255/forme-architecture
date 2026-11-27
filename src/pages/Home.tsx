import { useEffect, useState } from "react";
import Reveal from "../components/Reveal";
import { projects } from "../data/projects";
import type { Page } from "../App";

interface HomeProps {
  onNavigate: (p: Page) => void;
  onOpenProject: (id: string) => void;
}

const heroImg =
  "https://images.pexels.com/photos/28054849/pexels-photo-28054849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const studioImg =
  "https://images.pexels.com/photos/9617889/pexels-photo-9617889.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const interiorImg =
  "https://images.pexels.com/photos/8092165/pexels-photo-8092165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";
const caseImg =
  "https://images.pexels.com/photos/36394726/pexels-photo-36394726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200";

export default function Home({ onNavigate, onOpenProject }: HomeProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featured = projects.filter((p) => p.featured);

  return (
    <main>
      {/* HERO */}
      <section className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={heroImg}
            alt="Stone villa with infinity pool at dusk — The Stillwater Retreat concept"
            className="h-[115%] w-full object-cover opacity-90"
            style={{ transform: `translateY(${scrollY * 0.18}px) scale(1.05)` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-charcoal/25 to-charcoal/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-16 pt-40 md:px-10 md:pb-24">
          <Reveal>
            <p className="mb-6 flex items-center gap-3 text-[11px] uppercase tracking-[0.28em] text-ivory/70">
              <span className="inline-block h-px w-10 bg-ivory/60" />
              Architecture & Interior Design Studio
            </p>
          </Reveal>
          <Reveal delay={1}>
            <h1 className="max-w-4xl font-serif text-[52px] font-light leading-[0.95] text-ivory md:text-[96px] lg:text-[112px]">
              Spaces that <em className="font-light italic">speak.</em>
            </h1>
          </Reveal>
          <Reveal delay={2}>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ivory/80 md:text-base">
              Contemporary spaces designed around human experience, light and material harmony. We listen first — then draw.
            </p>
          </Reveal>
          <Reveal delay={3}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                onClick={() => onNavigate("projects")}
                className="bg-ivory px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-charcoal transition hover:bg-sand"
              >
                View Projects
              </button>
              <button
                onClick={() => onNavigate("contact")}
                className="border border-ivory/60 px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-ivory transition hover:bg-ivory hover:text-charcoal"
              >
                Book a Consultation
              </button>
            </div>
          </Reveal>

          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-3 border-t border-ivory/20 pt-6 text-[11px] uppercase tracking-[0.2em] text-ivory/60">
            <span>Residential</span>
            <span>Interiors</span>
            <span>Commercial</span>
            <span>Retreats</span>
            <span className="ml-auto hidden md:inline">Conceptual Portfolio — 2023–2025</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-b border-charcoal/10 bg-ivory py-4" aria-hidden="true">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap font-serif text-lg italic text-charcoal/50">
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k} className="flex gap-10">
              {["Light as material", "Honest construction", "Quiet luxury", "Human scale", "Timeless form"].map((t) => (
                <span key={t} className="flex items-center gap-10">
                  {t} <span className="text-[10px] not-italic text-taupe">◆</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* STUDIO INTRO */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <div className="md:col-span-5">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">01 — The Studio</p>
              <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] md:text-5xl">
                We design the feeling of a place, then build the facts around it.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Reveal delay={1}>
              <p className="text-[17px] leading-[1.8] text-charcoal/80">
                FORME is a small, senior-led practice working across architecture and interiors. Our projects begin not with a style, but with a way of life — how you wake, gather, work and rest. From that, the plan, the section and the material palette follow.
              </p>
              <p className="mt-5 text-[17px] leading-[1.8] text-charcoal/80">
                We favour restraint: fewer materials, deeper thought. Concrete that ages well, timber that warms with touch, stone that holds the day's heat. The result is space that feels inevitable — as if it could only ever have been this way.
              </p>
            </Reveal>
            <Reveal delay={2}>
              <div className="mt-10 grid grid-cols-3 gap-6 border-t border-charcoal/15 pt-8">
                {[
                  ["06", "Conceptual studies"],
                  ["04", "Disciplines, one studio"],
                  ["01", "Senior team, no hand-offs"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <p className="font-serif text-4xl font-light md:text-5xl">{n}</p>
                    <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-taupe">{l}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal className="mt-16">
          <div className="img-zoom overflow-hidden">
            <img
              src={studioImg}
              alt="Architect sketching plans at a studio desk"
              className="aspect-[16/8] w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-taupe">In the studio — drawing is still where every project begins.</p>
        </Reveal>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="bg-ivory-2/60">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">02 — Selected Work</p>
                <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">Conceptual studies</h2>
              </div>
              <button
                onClick={() => onNavigate("projects")}
                className="link-line text-[12px] uppercase tracking-[0.2em] text-charcoal"
              >
                All projects →
              </button>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) as 0 | 1 | 2}>
                <article
                  className="group cursor-pointer"
                  onClick={() => onOpenProject(p.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && onOpenProject(p.id)}
                >
                  <div className="img-zoom overflow-hidden bg-sand">
                    <img src={p.hero} alt={p.title} className="aspect-[4/5] w-full object-cover" loading="lazy" />
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
                        {p.category} · {p.year}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl font-light transition group-hover:italic">{p.title}</h3>
                      <p className="mt-1 text-sm text-charcoal/60">{p.tagline}</p>
                    </div>
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/20 transition group-hover:bg-charcoal group-hover:text-ivory">
                      ↗
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <p className="mt-8 text-xs text-charcoal/50">
              All projects are conceptual studies for demonstration purposes — not completed client commissions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">03 — Philosophy</p>
              <h2 className="mt-5 font-serif text-4xl font-light leading-tight">
                Less, but <em className="italic">better</em> — in every sense.
              </h2>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <div className="grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-3">
              {[
                {
                  n: "I",
                  t: "Light first",
                  d: "We study the sun before we draw the plan. Orientation, depth and aperture decide the character of every room.",
                },
                {
                  n: "II",
                  t: "Material honesty",
                  d: "Concrete as concrete, timber as timber. We choose few materials and use them with conviction and care.",
                },
                {
                  n: "III",
                  t: "Human measure",
                  d: "Ceiling heights, thresholds and furniture are tuned to the body and the day — not to the photograph.",
                },
              ].map((v, i) => (
                <Reveal key={v.n} delay={(i % 3) as 0 | 1 | 2} className="bg-ivory">
                  <div className="h-full p-8">
                    <p className="font-serif text-sm italic text-taupe">{v.n}</p>
                    <h3 className="mt-4 font-serif text-2xl font-light">{v.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{v.d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES STRIP */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-ivory/50">04 — Services</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight md:text-5xl">
              One studio, from first sketch to final detail.
            </h2>
          </Reveal>
          <div className="mt-12 divide-y divide-ivory/15 border-y border-ivory/15">
            {[
              ["Residential Architecture", "Houses and retreats designed around daily ritual and light."],
              ["Interior Design", "Complete interiors — joinery, furniture and material palettes."],
              ["Commercial Spaces", "Workplaces, hospitality and civic rooms with a clear point of view."],
              ["Renovation & Redesign", "Reworking existing buildings with surgical clarity."],
              ["Spatial Consultation", "Focused advice on layout, light and material for a single room or site."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={0}>
                <button
                  onClick={() => onNavigate("services")}
                  className="group flex w-full items-center justify-between gap-6 py-6 text-left transition hover:bg-ivory/5 md:py-7"
                >
                  <span className="flex items-baseline gap-5">
                    <span className="font-serif text-sm italic text-ivory/40">0{i + 1}</span>
                    <span>
                      <span className="block font-serif text-2xl font-light md:text-3xl">{t}</span>
                      <span className="mt-1 block text-sm text-ivory/60">{d}</span>
                    </span>
                  </span>
                  <span className="hidden h-11 w-11 shrink-0 items-center justify-center border border-ivory/30 transition group-hover:bg-ivory group-hover:text-charcoal md:flex">
                    →
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED CASE STUDY */}
      <section className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-32">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">05 — Featured Case Study</p>
        </Reveal>
        <div className="mt-10 grid items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="img-zoom overflow-hidden">
              <img src={caseImg} alt="The Solstice Residence at twilight" className="aspect-[4/3] w-full object-cover" loading="lazy" />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">Residential · Conceptual Study</p>
              <h3 className="mt-4 font-serif text-4xl font-light leading-tight md:text-5xl">The Solstice Residence</h3>
              <p className="mt-5 text-[16px] leading-[1.8] text-charcoal/75">
                A house tuned to the sun. Two quiet volumes and a courtyard of light — designed from solar studies, finished in concrete, oak and stone. Our most complete statement of the FORME method: listen, measure, then draw.
              </p>
              <dl className="mt-8 grid grid-cols-3 gap-6 border-t border-charcoal/15 pt-6 text-sm">
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">Area</dt>
                  <dd className="mt-1 font-serif text-xl">420 m²</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">Status</dt>
                  <dd className="mt-1 font-serif text-xl">Concept</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-taupe">Materials</dt>
                  <dd className="mt-1 font-serif text-xl">Concrete · Oak</dd>
                </div>
              </dl>
              <button
                onClick={() => onOpenProject("solstice-residence")}
                className="mt-8 bg-charcoal px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-ivory transition hover:bg-charcoal-2"
              >
                Read the Case Study →
              </button>
            </Reveal>
          </div>
        </div>
      </section>

      {/* INTERIOR TEASER + CTA */}
      <section className="relative overflow-hidden bg-charcoal">
        <img src={interiorImg} alt="Minimal interior with natural light" className="absolute inset-0 h-full w-full object-cover opacity-40" loading="lazy" />
        <div className="absolute inset-0 bg-charcoal/40" />
        <div className="relative mx-auto max-w-[1440px] px-6 py-24 text-center md:px-10 md:py-36">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-ivory/70">Begin a conversation</p>
            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-light leading-tight text-ivory md:text-6xl">
              Tell us how you live. We will draw the rest.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-ivory/75">
              A consultation is a conversation, not a sales pitch. Bring a site, a floor plan, or simply a feeling — we will bring the questions.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                onClick={() => onNavigate("contact")}
                className="bg-ivory px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-charcoal transition hover:bg-sand"
              >
                Request Consultation
              </button>
              <button
                onClick={() => onNavigate("studio")}
                className="border border-ivory/60 px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-ivory transition hover:bg-ivory hover:text-charcoal"
              >
                Meet the Studio
              </button>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
