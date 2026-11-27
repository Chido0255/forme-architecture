import { useEffect, useState } from "react";
import type { Page } from "../App";

interface NavProps {
  page: Page;
  onNavigate: (p: Page) => void;
}

const links: { label: string; page: Page }[] = [
  { label: "Projects", page: "projects" },
  { label: "Studio", page: "studio" },
  { label: "Services", page: "services" },
  { label: "Contact", page: "contact" },
];

export default function Nav({ page, onNavigate }: NavProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [page]);

  const isHome = page === "home" || page === "project";
  const dark = scrolled || !isHome || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        dark ? "bg-ivory/95 backdrop-blur-md border-b border-charcoal/10" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <button
          onClick={() => onNavigate("home")}
          className={`font-serif text-[26px] tracking-[0.28em] font-medium transition-colors ${dark ? "text-charcoal" : "text-ivory"}`}
          aria-label="FORME home"
        >
          FORME
        </button>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => onNavigate(l.page)}
              className={`link-line text-[12px] uppercase tracking-[0.18em] transition-colors ${
                page === l.page ? "active font-medium" : ""
              } ${dark ? "text-charcoal/80 hover:text-charcoal" : "text-ivory/85 hover:text-ivory"}`}
            >
              {l.label}
            </button>
          ))}
          <button
            onClick={() => onNavigate("contact")}
            className={`ml-2 border px-5 py-2.5 text-[12px] uppercase tracking-[0.18em] transition-all ${
              dark
                ? "border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory"
                : "border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal"
            }`}
          >
            Enquire
          </button>
        </nav>

        <button
          className={`flex flex-col gap-[6px] p-2 md:hidden ${dark ? "text-charcoal" : "text-ivory"}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <span className={`block h-px w-7 bg-current transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`} />
          <span className={`block h-px w-7 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`block h-px w-7 bg-current transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="animate-fade border-t border-charcoal/10 bg-ivory px-6 py-6 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile">
            {[{ label: "Home", page: "home" as Page }, ...links].map((l) => (
              <button
                key={l.page}
                onClick={() => onNavigate(l.page)}
                className={`flex items-center justify-between border-b border-charcoal/10 py-4 text-left font-serif text-2xl ${
                  page === l.page ? "text-charcoal" : "text-charcoal/70"
                }`}
              >
                {l.label}
                <span className="text-sm">→</span>
              </button>
            ))}
            <p className="pt-4 text-[11px] uppercase tracking-[0.2em] text-taupe">Spaces that speak.</p>
          </nav>
        </div>
      )}
    </header>
  );
}
