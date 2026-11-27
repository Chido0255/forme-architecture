import Reveal from "../components/Reveal";
import type { Page } from "../App";

interface StudioProps {
  onNavigate: (p: Page) => void;
}

const processSteps = [
  {
    n: "01",
    t: "Listen",
    d: "Every project starts with a conversation about how you live, work or gather. We visit the site, study the light, and ask the questions that matter — then stop talking and start observing.",
  },
  {
    n: "02",
    t: "Measure",
    d: "We test ideas against reality: sun paths, views, budgets, materials and regulations. Concepts that cannot be built beautifully are discarded early, however seductive.",
  },
  {
    n: "03",
    t: "Draw",
    d: "Plans, sections and models are developed together — architecture and interiors in one hand. Drawings are precise, minimal and honest about what they show.",
  },
  {
    n: "04",
    t: "Refine",
    d: "Materials are sampled at full scale. Joinery, lighting and furniture are resolved to the millimetre. Nothing is left to site improvisation.",
  },
  {
    n: "05",
    t: "Deliver",
    d: "We stay with the project through construction, protecting the design intent on site. Handover is the beginning of the building's life, not the end of ours.",
  },
];

const values = [
  {
    t: "Restraint is a skill",
    d: "Saying no — to a material, a gesture, a room — is often the most important design decision. We edit until only what is necessary remains.",
  },
  {
    t: "Beauty must work",
    d: "A beautiful detail that fails in use is not beautiful. Every surface we specify is tested against touch, wear, light and time.",
  },
  {
    t: "Fewer, deeper",
    d: "We take on a small number of projects and give each our full attention. Senior designers draw; senior designers build.",
  },
  {
    t: "Built to last",
    d: "We favour materials and details that age with dignity over finishes that photograph well and fade quickly.",
  },
];

const team = [
  {
    role: "Principal Architect",
    focus: "Concept, planning & design leadership",
    desc: "Leads every project from first conversation to final detail. Responsible for the architectural idea and its rigorous development.",
    initials: "PA",
  },
  {
    role: "Head of Interiors",
    focus: "Interior architecture, joinery & furniture",
    desc: "Shapes the inner life of each building — material palettes, bespoke joinery and furniture that make rooms feel inevitable.",
    initials: "HI",
  },
  {
    role: "Senior Architect",
    focus: "Technical design & construction",
    desc: "Translates concepts into buildable, beautiful detail. Coordinates consultants and protects quality on site.",
    initials: "SA",
  },
  {
    role: "Interior Designer",
    focus: "FF&E, styling & material research",
    desc: "Curates the final layer — textiles, lighting and objects — with the same restraint as the architecture beneath.",
    initials: "ID",
  },
  {
    role: "Visualisation Lead",
    focus: "Models, imagery & presentation",
    desc: "Builds the physical and digital models that let clients walk through a building before it exists.",
    initials: "VL",
  },
  {
    role: "Studio Coordinator",
    focus: "Client liaison & project delivery",
    desc: "The calm centre of every commission — programmes, budgets and communication handled with clarity.",
    initials: "SC",
  },
];

export default function Studio({ onNavigate }: StudioProps) {
  return (
    <main className="pt-28 md:pt-36">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">The Studio</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl font-light leading-[1.02] md:text-7xl">
            A small studio with a <em className="italic">large</em> standard.
          </h1>
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.85] text-charcoal/70">
            FORME is a senior-led architecture and interior design practice. We work with private clients, developers and institutions who value clarity over decoration — and who understand that the best spaces are the ones that feel effortless.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="img-zoom overflow-hidden">
            <img
              src="https://images.pexels.com/photos/6615235/pexels-photo-6615235.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
              alt="Studio workspace with architectural sketches and blueprints"
              className="aspect-[16/8] w-full object-cover"
              loading="lazy"
            />
          </div>
          <p className="mt-3 text-[11px] uppercase tracking-[0.18em] text-taupe">The studio table — where every project is argued over, kindly.</p>
        </Reveal>

        {/* PHILOSOPHY */}
        <section className="py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-4">
              <Reveal>
                <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Philosophy</p>
                <h2 className="mt-4 font-serif text-4xl font-light leading-tight">Architecture as a form of attention.</h2>
              </Reveal>
            </div>
            <div className="md:col-span-8">
              <Reveal delay={1}>
                <div className="space-y-6 text-[16px] leading-[1.85] text-charcoal/75">
                  <p>
                    We believe a building should be understood by the body before it is understood by the mind. The weight of a door, the depth of a windowsill, the sound of a room at rest — these are the details that make a space feel right, long before anyone can explain why.
                  </p>
                  <p>
                    Our work is contemporary but not fashionable. We draw on the discipline of modernism, the warmth of craft traditions, and the intelligence of vernacular building — then filter everything through the specifics of each site and each client.
                  </p>
                  <p>
                    The result is architecture that is quiet on the outside and generous within: spaces that speak softly, and therefore clearly.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>

      {/* PROCESS */}
      <section className="bg-charcoal text-ivory">
        <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-ivory/50">Design Process</p>
            <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">Five stages, no surprises.</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ivory/65">
              A clear process protects both the design and the client. You always know what happens next, what it costs, and what decision is needed from you.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden border border-ivory/15 bg-ivory/15 md:grid-cols-5">
            {processSteps.map((s, i) => (
              <Reveal key={s.n} delay={(i % 5) as 0 | 1 | 2 | 3} className="bg-charcoal">
                <div className="flex h-full flex-col p-7">
                  <span className="font-serif text-sm italic text-ivory/40">{s.n}</span>
                  <h3 className="mt-4 font-serif text-2xl font-light">{s.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/65">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES */}
      <div className="mx-auto max-w-[1440px] px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">Values</p>
          <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">What we hold to.</h2>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={(i % 2) as 0 | 1}>
              <div className="group h-full border border-charcoal/15 p-8 transition hover:border-charcoal/40 hover:bg-ivory-2/50">
                <span className="font-serif text-sm italic text-taupe">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-2xl font-light">{v.t}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-charcoal/70">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* TEAM */}
        <section className="py-20 md:py-28">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.28em] text-taupe">The Team</p>
            <h2 className="mt-4 max-w-2xl font-serif text-4xl font-light leading-tight md:text-5xl">
              Senior people, presented by role.
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-charcoal/65">
              We present our team by responsibility rather than biography. Every role below is involved in every project — there are no hand-offs to juniors.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.role} delay={(i % 3) as 0 | 1 | 2}>
                <div className="flex h-full flex-col border border-charcoal/15 bg-ivory p-8 transition hover:border-charcoal/40">
                  <div className="flex items-center justify-between">
                    <span className="flex h-14 w-14 items-center justify-center bg-charcoal font-serif text-lg tracking-widest text-ivory">
                      {m.initials}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.16em] text-taupe">FORME</span>
                  </div>
                  <h3 className="mt-6 font-serif text-2xl font-light">{m.role}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-taupe">{m.focus}</p>
                  <p className="mt-4 text-sm leading-[1.75] text-charcoal/70">{m.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 border-t border-charcoal/15 py-12 md:flex-row md:items-center">
            <p className="max-w-lg font-serif text-2xl font-light leading-snug md:text-3xl">
              Work with a studio that will tell you what you need to hear.
            </p>
            <button
              onClick={() => onNavigate("contact")}
              className="shrink-0 bg-charcoal px-8 py-4 text-[12px] uppercase tracking-[0.2em] text-ivory transition hover:bg-charcoal-2"
            >
              Start a Conversation →
            </button>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
