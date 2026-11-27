export type ProjectCategory = "Residential" | "Interior" | "Commercial" | "Retreat";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  location: string;
  year: string;
  area: string;
  status: string;
  tagline: string;
  description: string;
  overview: string[];
  objectives: string[];
  materials: string;
  approach: string;
  hero: string;
  gallery: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    id: "solstice-residence",
    title: "The Solstice Residence",
    category: "Residential",
    location: "Conceptual — Coastal Terrain",
    year: "2025 · Concept",
    area: "420 m²",
    status: "Conceptual Study",
    tagline: "A house tuned to the sun.",
    description:
      "A low, horizontal residence organised around a single courtyard of light. Rooms open and close with the seasons — deep overhangs in summer, borrowed warmth in winter.",
    overview: [
      "The Solstice Residence begins with a simple question: how does a house behave across a full year of light? Rather than fixing a single ideal view, the plan is calibrated to the sun's path — morning rooms to the east, evening rooms to the west, and a central court that gathers light at noon.",
      "Mass is kept low and quiet. A single-storey bar of board-formed concrete and timber screens the living spaces from the road, while a second, lighter volume holds the private rooms. Between them, the courtyard becomes the true living room — shaded, planted, and open to the sky.",
      "Inside, the palette is restrained: lime-washed walls, oiled oak, and stone floors that hold the day's warmth. Furniture is low and loose, so the architecture — not the objects — sets the rhythm of the house.",
    ],
    objectives: [
      "Maximise daylight autonomy while preventing glare and overheating",
      "Create a legible hierarchy between public, private and outdoor rooms",
      "Use a small, honest material palette that ages gracefully",
      "Design for passive performance before active systems",
    ],
    materials:
      "Board-formed concrete, oiled European oak, lime plaster, honed limestone, blackened steel, low-iron glazing.",
    approach:
      "Section-driven design. The roof line, overhang depth and courtyard proportions were derived from solar studies, then tested against daily routines — where does morning coffee happen, where does the evening gather? Form follows use, then light.",
    hero: "https://images.pexels.com/photos/36394726/pexels-photo-36394726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/36676879/pexels-photo-36676879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/8092165/pexels-photo-8092165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/8146213/pexels-photo-8146213.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/27626185/pexels-photo-27626185.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    featured: true,
  },
  {
    id: "monolith-house",
    title: "The Monolith House",
    category: "Residential",
    location: "Conceptual — Urban Plot",
    year: "2024 · Concept",
    area: "310 m²",
    status: "Conceptual Study",
    tagline: "Solid outside. Soft within.",
    description:
      "A compact urban house wrapped in a single concrete shell. The exterior is deliberately mute; the interior is carved for light, timber and quiet.",
    overview: [
      "On a tight city plot, the Monolith House proposes restraint as a luxury. A single, unbroken concrete envelope gives the house privacy and thermal mass, while a small number of precisely placed openings control view, light and ventilation.",
      "The plan is organised vertically. Ground floor holds the shared rooms around a double-height void; the upper floor is a calm sequence of bedrooms and studies. A central stair — cast in place, lit from above — becomes the organising element.",
      "Material contrast does the emotional work: cool concrete outside, warm oak and wool inside. Every interior surface is either touched daily or left to weather — nothing is decorative without purpose.",
    ],
    objectives: [
      "Achieve privacy and acoustic calm on a dense urban site",
      "Introduce generous daylight deep into a narrow plan",
      "Reduce the material palette to three primary materials",
      "Design a stair and void that connect the house socially and visually",
    ],
    materials:
      "In-situ concrete, fumed oak, wool felt, brushed brass, matte black steel, clear glazing.",
    approach:
      "Subtractive design. We began with a solid block and removed only what was necessary — a courtyard of light, a stair void, a reading window. The result is a house that feels carved rather than constructed.",
    hero: "https://images.pexels.com/photos/11312129/pexels-photo-11312129.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/33217595/pexels-photo-33217595.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/20578676/pexels-photo-20578676.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/17488406/pexels-photo-17488406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/8146330/pexels-photo-8146330.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    featured: true,
  },
  {
    id: "stillwater-retreat",
    title: "The Stillwater Retreat",
    category: "Retreat",
    location: "Conceptual — Lakeside",
    year: "2025 · Concept",
    area: "280 m²",
    status: "Conceptual Study",
    tagline: "Slowness, built in stone and water.",
    description:
      "A lakeside retreat for two, where every room faces the water and every threshold is a place to pause. Architecture as a form of rest.",
    overview: [
      "The Stillwater Retreat is conceived as a sequence of pauses: arrival, threshold, hearth, water. A stone spine runs parallel to the shore, holding the service rooms and fireplace, while sleeping and bathing pavilions float lightly on either side.",
      "Water is treated as a material. A still reflecting pool mirrors the sky and extends the lake into the house; an infinity edge dissolves the boundary between pool and horizon at dusk.",
      "Interiors are almost empty by design. One long bench, one table, one bed — each placed to frame a view. The retreat asks little of its occupants except attention.",
    ],
    objectives: [
      "Frame water and sky as the primary interior views",
      "Create a clear ritual of arrival, gathering and withdrawal",
      "Use stone and timber that weather with the landscape",
      "Minimise visual clutter to support genuine rest",
    ],
    materials:
      "Local stone, untreated larch, linen, travertine, blackened bronze, still water.",
    approach:
      "Landscape-first design. The building was placed by tracing sightlines from a single chair — the hearth seat — then working outward. Structure, openings and planting all serve that one view.",
    hero: "https://images.pexels.com/photos/28054849/pexels-photo-28054849.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/31817157/pexels-photo-31817157.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/24805051/pexels-photo-24805051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/20975727/pexels-photo-20975727.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/6283963/pexels-photo-6283963.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
    featured: true,
  },
  {
    id: "urban-courtyard",
    title: "The Urban Courtyard",
    category: "Commercial",
    location: "Conceptual — City Block",
    year: "2024 · Concept",
    area: "1,150 m²",
    status: "Conceptual Study",
    tagline: "A room for the city, open to the sky.",
    description:
      "A mixed-use courtyard building that turns its back on the street and its face to the sun. Workspaces, studios and a public garden share one quiet centre.",
    overview: [
      "The Urban Courtyard rethinks the city block as a domestic interior. Instead of a sealed commercial slab, the building wraps a planted courtyard — a shared room that brings daylight, air and encounter to every floor.",
      "Ground floor is porous: a gallery, a café and a materials library open to the street. Above, studios and small offices overlook the garden, with deep balconies that shade the facade and offer a place to work outdoors.",
      "The architecture is deliberately ordinary in material — brick, timber and glass — so that the courtyard, not the building, becomes the memorable element.",
    ],
    objectives: [
      "Bring daylight and outdoor space to every workspace",
      "Create a genuinely public garden within a private block",
      "Support flexible, small-scale tenancies over time",
      "Reduce embodied carbon through reuse and simple construction",
    ],
    materials:
      "Clay brick, cross-laminated timber, clear glass, galvanised steel, planted courtyard with native species.",
    approach:
      "Courtyard-first planning. The garden's size, orientation and planting were fixed before the building — the architecture is simply the frame that holds it.",
    hero: "https://images.pexels.com/photos/18587791/pexels-photo-18587791.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/39851576/pexels-photo-39851576.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/40219214/pexels-photo-40219214.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/7031595/pexels-photo-7031595.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/35288711/pexels-photo-35288711.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
  },
  {
    id: "atelier-loft",
    title: "The Atelier Loft",
    category: "Interior",
    location: "Conceptual — Converted Warehouse",
    year: "2025 · Concept",
    area: "180 m²",
    status: "Conceptual Study",
    tagline: "A home that works as hard as its owner.",
    description:
      "A live-work loft for a maker, where the workshop and the living room share one generous volume. Storage is architecture; clutter is designed away.",
    overview: [
      "The Atelier Loft is an interior study in productive domesticity. A single open volume holds living, working and sleeping, divided not by walls but by a full-height wall of oak storage — shelving, drawers and a hidden bed that folds into the joinery.",
      "The palette is warm and tactile: oiled oak, lime plaster, black steel and one bold colour — a deep ochre — used sparingly to mark the hearth and the entry.",
      "Every object has a home. The design includes a complete storage audit, so the loft can be reset in minutes and the work can take over the room when needed.",
    ],
    objectives: [
      "Support a live-work routine without visual chaos",
      "Design storage as the primary architectural element",
      "Retain the warehouse character while adding domestic warmth",
      "Create distinct zones without enclosing the volume",
    ],
    materials:
      "Oiled oak, lime plaster, blackened steel, ochre mineral paint, wool, honed concrete floor.",
    approach:
      "Furniture-scale architecture. We designed the storage wall first — at 1:1, in the studio — then planned the room around what it could hold. The architecture is the joinery.",
    hero: "https://images.pexels.com/photos/8092165/pexels-photo-8092165.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/8089155/pexels-photo-8089155.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/6588591/pexels-photo-6588591.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/7614608/pexels-photo-7614608.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/6980724/pexels-photo-6980724.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
  },
  {
    id: "stone-pavilion",
    title: "The Stone Pavilion",
    category: "Commercial",
    location: "Conceptual — Civic Garden",
    year: "2023 · Concept",
    area: "240 m²",
    status: "Conceptual Study",
    tagline: "A small building with a large presence.",
    description:
      "A civic pavilion of stone and glass — part café, part reading room, part shelter — designed to be used by everyone and owned by no one.",
    overview: [
      "The Stone Pavilion proposes that public buildings should be quiet, durable and generous. A low stone plinth holds a glass room for a café and reading space; a deep timber roof extends beyond the walls to create a shaded loggia for the garden.",
      "The plan is a simple rectangle with no back-of-house — everything is visible, everything is shared. Seating is built in, so the pavilion works even when the café is closed.",
      "Stone is used as a civic material: heavy, local and long-lived. Glass and timber keep the interior light and warm. The building is designed to be maintained by the city, not just admired by architects.",
    ],
    objectives: [
      "Create a free, welcoming public interior in a civic garden",
      "Design for low maintenance and long civic life",
      "Use local, durable materials with low embodied carbon",
      "Make the building legible and open at all hours",
    ],
    materials:
      "Local stone, laminated timber, clear glass, bronze mesh, honed concrete.",
    approach:
      "Typology study. We examined historic pavilions, tea houses and reading rooms to extract a simple, robust type — plinth, glass room, roof — then refined proportions and details for contemporary use.",
    hero: "https://images.pexels.com/photos/28506788/pexels-photo-28506788.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    gallery: [
      "https://images.pexels.com/photos/11801921/pexels-photo-11801921.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/15146875/pexels-photo-15146875.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/16512513/pexels-photo-16512513.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
      "https://images.pexels.com/photos/12694340/pexels-photo-12694340.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    ],
  },
];

export const categories: ("All" | ProjectCategory)[] = [
  "All",
  "Residential",
  "Interior",
  "Commercial",
  "Retreat",
];
