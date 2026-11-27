import { useState } from "react";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import { projects, type Project } from "../data/projects";
import type { Page } from "../App";

interface ProjectDetailProps {
  project: Project;
  onNavigate: (p: Page) => void;
  onOpenProject: (id: string) => void;
}

export default function ProjectDetail({ project, onNavigate, onOpenProject }: ProjectDetailProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const related = projects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main>
      {/* HERO */}
      <section className="relative flex min-h-[72svh] items-end overflow-hidden bg-charcoal">
        <img src={project.hero} alt={project.title} className="absolute inset-0 h-full w-full object-cover opacity-85" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-charcoal/40" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 pt-44 md:px-10 md:pb-20">
          <button
            onClick={() => onNavigate("projects")}
            className="mb-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ivory/80 transition hover:text-ivory"
          >
            ← All Projects
          </button>
          <p className="text-[11px] uppercase tracking-[0.28em] text-ivory/70">
            {project.category} · {project.status}
          </p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl font-light leading-[1.02] text-ivory md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-4 font-serif text-xl italic text-ivory/80 md:text-2xl">{project.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 border-t border-ivory/25 pt-6 text-[11px] uppercase tracking-[0.18em] text-ivory/70">
            <span>{project.location}</span>
            <span>{project.year}</span>
            <span>{project.area}</span>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Overview</p>
              <p className="mt-6 font-serif text-[22px] font-light leading-[1.5] text-charcoal md:text-[26px]">
                {project.description}
              </p>
              <div className="mt-8 space-y-5 text-[16px] leading-[1.85] text-charcoal/75">
                {project.overview.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="md:col-span-5">
            <Reveal delay={1}>
              <aside className="border border-charcoal/15 bg-ivory-2/50 p-8">
                <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">Project Information</p>
                <dl className="mt-6 divide-y divide-charcoal/10 text-sm">
                  {[
                    ["Project", project.title],
                    ["Category", project.category],
                    ["Location", project.location],
                    ["Year", project.year],
                    ["Area", project.area],
                    ["Status", project.status],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-6 py-3">
                      <dt className="uppercase tracking-[0.12em] text-taupe text-[11px] pt-0.5">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-6 border-t border-charcoal/10 pt-5 text-xs leading-relaxed text-charcoal/55">
                  This is a conceptual study created for demonstration. It does not represent a completed client commission.
                </p>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      {/* OBJECTIVES + MATERIALS */}
      <section className="bg-ivory-2/60">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal>
              <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Design Objectives</p>
              <ul className="mt-8 space-y-0">
                {project.objectives.map((o, i) => (
                  <li key={i} className="flex gap-5 border-b border-charcoal/10 py-5">
                    <span className="font-serif text-sm italic text-taupe">0{i + 1}</span>
                    <span className="text-[15px] leading-relaxed text-charcoal/80">{o}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={1}>
              <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Materials & Approach</p>
              <h3 className="mt-6 font-serif text-2xl font-light">Material palette</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-charcoal/75">{project.materials}</p>
              <h3 className="mt-10 font-serif text-2xl font-light">Architectural approach</h3>
              <p className="mt-3 text-[15px] leading-[1.8] text-charcoal/75">{project.approach}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
        <Reveal>
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Gallery</p>
              <h2 className="mt-3 font-serif text-3xl font-light md:text-4xl">Views & details</h2>
            </div>
            <p className="hidden text-[11px] uppercase tracking-[0.18em] text-taupe md:block">Click to enlarge</p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {project.gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 2) as 0 | 1}>
              <button
                onClick={() => setLightbox(i)}
                className="img-zoom block w-full overflow-hidden bg-sand text-left"
                aria-label={`Enlarge image ${i + 1} of ${project.title}`}
              >
                <img
                  src={src}
                  alt={`${project.title} — gallery image ${i + 1}`}
                  className={`w-full object-cover ${i === 0 ? "aspect-[16/10]" : "aspect-[4/3]"}`}
                  loading="lazy"
                />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* RELATED */}
      <section className="border-t border-charcoal/10 bg-ivory-2/40">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Continue Exploring</p>
            <h2 className="mt-3 font-serif text-3xl font-light md:text-4xl">Related studies</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) as 0 | 1 | 2}>
                <article
                  className="group cursor-pointer"
                  onClick={() => onOpenProject(p.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && onOpenProject(p.id)}
                >
                  <div className="img-zoom overflow-hidden bg-sand">
                    <img src={p.hero} alt={p.title} className="aspect-[4/3] w-full object-cover" loading="lazy" />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-taupe">{p.category}</p>
                  <h3 className="mt-1 font-serif text-2xl font-light transition group-hover:italic">{p.title}</h3>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal>
            <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-charcoal/15 pt-10">
              <p className="font-serif text-2xl font-light">Have a space in mind?</p>
              <button
                onClick={() => onNavigate("contact")}
                className="bg-charcoal px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-ivory transition hover:bg-charcoal-2"
              >
                Request Consultation →
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <Lightbox images={project.gallery} index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
    </main>
  );
}
