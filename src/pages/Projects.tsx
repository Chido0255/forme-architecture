import { useMemo, useState } from "react";
import Reveal from "../components/Reveal";
import { categories, projects, type ProjectCategory } from "../data/projects";
import type { Page } from "../App";

interface ProjectsProps {
  onNavigate: (p: Page) => void;
  onOpenProject: (id: string) => void;
}

export default function Projects({ onOpenProject }: ProjectsProps) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <main className="pt-28 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Portfolio</p>
          <h1 className="mt-4 font-serif text-5xl font-light leading-[1.02] md:text-7xl">
            Projects
          </h1>
          <p className="mt-5 max-w-2xl text-[16px] leading-[1.8] text-charcoal/70">
            Six conceptual studies exploring how architecture can shape daily life. Each project is an original design exercise — presented here to show how we think, not as completed commissions.
          </p>
        </Reveal>

        {/* Filters */}
        <Reveal delay={1}>
          <div className="mt-10 flex flex-wrap items-center gap-2 border-y border-charcoal/15 py-4" role="group" aria-label="Filter projects">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={`px-5 py-2.5 text-[12px] uppercase tracking-[0.16em] transition ${
                  filter === c
                    ? "bg-charcoal text-ivory"
                    : "border border-charcoal/20 text-charcoal/70 hover:border-charcoal hover:text-charcoal"
                }`}
                aria-pressed={filter === c}
              >
                {c}
              </button>
            ))}
            <span className="ml-auto hidden text-[11px] uppercase tracking-[0.18em] text-taupe md:inline">
              {filtered.length} {filtered.length === 1 ? "study" : "studies"}
            </span>
          </div>
        </Reveal>

        {/* Grid */}
        <div className="mt-12 grid gap-x-6 gap-y-14 pb-24 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p, i) => (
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
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-charcoal/10 pb-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
                      {p.category} · {p.year}
                    </p>
                    <h2 className="mt-2 font-serif text-[26px] font-light leading-tight transition group-hover:italic">
                      {p.title}
                    </h2>
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal/60">{p.description}</p>
                    <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-taupe">{p.location}</p>
                  </div>
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center border border-charcoal/20 transition group-hover:bg-charcoal group-hover:text-ivory">
                    ↗
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="pb-24 text-center font-serif text-2xl italic text-charcoal/50">
            No studies in this category yet.
          </p>
        )}
      </div>
    </main>
  );
}
