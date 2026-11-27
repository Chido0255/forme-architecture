import type { Page } from "../App";

interface FooterProps {
  onNavigate: (p: Page) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-10 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-[42px] leading-none tracking-[0.22em] md:text-[56px]">FORME</p>
            <p className="mt-4 font-serif text-xl italic text-ivory/70">Spaces that speak.</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
              A contemporary architecture and interior design studio. We design around human experience, light and material — nothing more, nothing less.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/40">Explore</p>
            <ul className="mt-5 space-y-3">
              {(
                [
                  ["Projects", "projects"],
                  ["Studio", "studio"],
                  ["Services", "services"],
                  ["Contact", "contact"],
                ] as [string, Page][]
              ).map(([label, p]) => (
                <li key={p}>
                  <button onClick={() => onNavigate(p)} className="link-line text-sm text-ivory/80 hover:text-ivory">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.22em] text-ivory/40">Studio</p>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed text-ivory/70">
              <p>FORME Studio — Conceptual Practice</p>
              <p>By appointment only</p>
              <p>
                <a href="mailto:studio@forme.example" className="link-line hover:text-ivory">
                  studio@forme.example
                </a>
              </p>
            </address>
            <div className="mt-8 border border-ivory/20 p-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-ivory/50">Note</p>
              <p className="mt-2 text-xs leading-relaxed text-ivory/60">
                All projects shown are conceptual studies created for demonstration. They are not completed client commissions.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-ivory/15 pt-8 text-[11px] uppercase tracking-[0.18em] text-ivory/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} FORME — All rights reserved</p>
          <p>Digital concept by IAD Tech Limited.</p>
        </div>
      </div>
    </footer>
  );
}
