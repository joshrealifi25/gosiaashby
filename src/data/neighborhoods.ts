/**
 * Neighborhood guides — the areas Gosia serves, in her order of priority.
 *
 * TODO(confirm): DRAFT copy. Facts are limited to well-known, stable
 * landmarks; Gosia should review each guide and add her own insider notes
 * (`insiderNotes`), which render as "Gosia's take" when filled in.
 *
 * `mls` says how market stats are pulled: by MLS city name where the area is
 * its own city, otherwise by ZIP code (LA neighborhoods share City =
 * "Los Angeles" in the MLS). Shared ZIPs mean some stats overlap.
 */

export interface Neighborhood {
  slug: string;
  name: string;
  /** One-line description for cards. */
  tagline: string;
  /** Guide paragraphs. */
  intro: string[];
  /** Short "known for" points. */
  highlights: string[];
  /** Gosia's own insider tips. Empty hides the section. */
  insiderNotes: string[];
  mls: { cities?: string[]; zips: string[] };
}

export const neighborhoods: Neighborhood[] = [
  {
    slug: "santa-monica",
    name: "Santa Monica",
    tagline: "A walkable beach city with distinct neighborhoods, from North of Montana to Ocean Park.",
    intro: [
      "Santa Monica pairs an oceanfront setting with a true small-city feel. Each neighborhood has its own character: the wide, tree-lined streets north of Montana Avenue, the beach-cottage charm of Ocean Park, and the quieter blocks of Sunset Park.",
      "Housing ranges from oceanfront condominiums to traditional and architect-designed single-family homes, and the city runs its own public school district with Malibu.",
    ],
    highlights: [
      "Montana Avenue and Main Street shopping",
      "Santa Monica Pier and the beach bike path",
      "Metro E Line service to Downtown LA",
      "Santa Monica-Malibu Unified School District",
    ],
    insiderNotes: [],
    mls: { cities: ["Santa Monica"], zips: [] },
  },
  {
    slug: "venice",
    name: "Venice",
    tagline: "Canals, creative energy, and some of the Westside's most interesting architecture.",
    intro: [
      "Venice is known for its walk streets, the historic canals, and an independent, creative spirit. Abbot Kinney Boulevard anchors the neighborhood with restaurants, galleries and shops.",
      "Original beach bungalows sit beside striking contemporary homes, which makes Venice a favorite for buyers who care about design.",
    ],
    highlights: [
      "Venice Canals and the walk streets",
      "Abbot Kinney Boulevard",
      "Venice Beach and the boardwalk",
      "A mix of bungalows and modern architecture",
    ],
    insiderNotes: [],
    mls: { zips: ["90291"] },
  },
  {
    slug: "west-la",
    name: "West LA",
    tagline: "Central and convenient, with Sawtelle's food scene close by.",
    intro: [
      "West Los Angeles sits between Santa Monica, Brentwood and Culver City, which makes it one of the most convenient places on the Westside for getting around.",
      "Condominiums, townhomes and modest single-family homes give buyers more options at different price points, and Sawtelle Boulevard brings one of the city's best-loved food streets to the neighborhood.",
    ],
    highlights: [
      "Sawtelle Japantown",
      "Easy access to the 405 and 10 freeways",
      "Condos, townhomes and single-family homes",
    ],
    insiderNotes: [],
    mls: { zips: ["90025"] },
  },
  {
    slug: "mar-vista",
    name: "Mar Vista",
    tagline: "A neighborly community with a celebrated mid-century modern tract.",
    intro: [
      "Mar Vista offers a relaxed, residential feel close to Venice and Santa Monica. Its Sunday farmers market is a weekly gathering point for the neighborhood.",
      "Architecture lovers know Mar Vista for the Mar Vista Tract, a preserved collection of post-war modernist homes designed by Gregory Ain.",
    ],
    highlights: [
      "Mar Vista Tract (Gregory Ain modernist homes)",
      "Sunday farmers market",
      "Close to Venice, Santa Monica and Culver City",
    ],
    insiderNotes: [],
    mls: { zips: ["90066"] },
  },
  {
    slug: "marina-del-rey",
    name: "Marina del Rey",
    tagline: "Waterfront living around one of the country's largest small-boat harbors.",
    intro: [
      "Marina del Rey is built around its harbor, with homes and condominiums oriented to the water, boating, and coastal paths.",
      "It appeals to buyers who want a lock-and-leave lifestyle near the beach, as well as to boaters and active outdoor lovers.",
    ],
    highlights: [
      "Harbor, boating and waterfront paths",
      "Condominiums and townhomes with water views",
      "Next to Venice and Playa del Rey",
    ],
    insiderNotes: [],
    mls: { zips: ["90292"] },
  },
  {
    slug: "pacific-palisades",
    name: "Pacific Palisades",
    tagline: "A close-knit coastal community, rebuilding with care.",
    intro: [
      "Pacific Palisades sits between the Santa Monica Mountains and the ocean and has long been prized for its village atmosphere, parks and trails.",
      "Since the January 2025 Palisades Fire, much of the community has been rebuilding. Buyers, sellers and owners face questions about lots, permits and new construction that call for careful, experienced guidance.",
    ],
    highlights: [
      "Palisades Village",
      "Canyon trails and coastal access",
      "Rebuilding and new-construction opportunities",
    ],
    insiderNotes: [],
    mls: { zips: ["90272"] },
  },
  {
    slug: "brentwood",
    name: "Brentwood",
    tagline: "Tree-lined streets, estate homes, and a relaxed village center.",
    intro: [
      "Brentwood is one of the Westside's most established neighborhoods, known for its gracious streets, larger lots and a mix of traditional estates and contemporary homes.",
      "San Vicente Boulevard, with its landmark coral trees, and the Brentwood Country Mart give the neighborhood a relaxed, village-like heart.",
    ],
    highlights: [
      "San Vicente Boulevard and its coral trees",
      "Brentwood Country Mart",
      "Close to the Getty Center",
    ],
    insiderNotes: [],
    mls: { zips: ["90049"] },
  },
  {
    slug: "westchester",
    name: "Westchester",
    tagline: "Mid-century homes and a strong community feel near the coast.",
    intro: [
      "Westchester offers mid-century single-family homes on generous lots, close to the beach and to the growing Playa Vista area.",
      "Home to Loyola Marymount University, it has a settled, community-focused character that draws families and long-term owners.",
    ],
    highlights: [
      "Mid-century single-family homes",
      "Loyola Marymount University",
      "Near Playa Vista and the beach",
    ],
    insiderNotes: [],
    mls: { zips: ["90045"] },
  },
  {
    slug: "palms",
    name: "Palms",
    tagline: "Central, transit-friendly, and a good entry point to the Westside.",
    intro: [
      "Palms is one of the Westside's most central neighborhoods, with Metro E Line access and quick connections to Culver City, Century City and Santa Monica.",
      "Condominiums and smaller homes make it a practical first step into Westside ownership.",
    ],
    highlights: [
      "Metro E Line access",
      "Central location between Culver City and West LA",
      "Condominiums and townhomes",
    ],
    insiderNotes: [],
    mls: { zips: ["90034"] },
  },
  {
    slug: "culver-city",
    name: "Culver City",
    tagline: "A small city with big creative energy and its own school district.",
    intro: [
      "Culver City combines a lively, walkable downtown with established residential neighborhoods. Its long history with film studios and a newer wave of creative and tech companies give it a distinct energy.",
      "The city runs its own school district, and the Metro E Line and Ballona Creek path make getting around easy.",
    ],
    highlights: [
      "Downtown Culver City dining",
      "Culver City Unified School District",
      "Metro E Line and the Ballona Creek path",
    ],
    insiderNotes: [],
    mls: { cities: ["Culver City"], zips: [] },
  },
  {
    slug: "beverlywood",
    name: "Beverlywood",
    tagline: "A planned residential community of traditional homes and quiet streets.",
    intro: [
      "Beverlywood is a planned community known for its tree-lined streets, well-kept traditional homes and strong sense of neighborhood pride.",
      "Its central location near Century City, Culver City and Beverly Hills makes it a quiet retreat that is still close to everything.",
    ],
    highlights: [
      "Traditional homes on quiet, tree-lined streets",
      "Near Century City and Beverly Hills",
      "Strong neighborhood identity",
    ],
    insiderNotes: [],
    mls: { zips: ["90035"] },
  },
  {
    slug: "cheviot-hills",
    name: "Cheviot Hills",
    tagline: "Gracious homes beside some of the Westside's best parkland.",
    intro: [
      "Cheviot Hills is a residential enclave of gracious single-family homes, bordered by Rancho Park and the Cheviot Hills Recreation Center.",
      "Open space, quiet streets and a central location close to Century City make it a long-time favorite.",
    ],
    highlights: [
      "Rancho Park golf course",
      "Cheviot Hills Recreation Center",
      "Close to Century City",
    ],
    insiderNotes: [],
    mls: { zips: ["90064"] },
  },
  {
    slug: "topanga",
    name: "Topanga",
    tagline: "Canyon living with an artistic, back-to-nature spirit.",
    intro: [
      "Topanga offers a rare sense of retreat within reach of the Westside, with canyon homes set among the Santa Monica Mountains.",
      "Its artistic community and access to Topanga State Park suit buyers who want space, nature and character.",
    ],
    highlights: [
      "Topanga State Park trails",
      "Canyon homes with land and privacy",
      "An artistic, independent community",
    ],
    insiderNotes: [],
    mls: { zips: ["90290"] },
  },
];

export const getNeighborhood = (slug: string) =>
  neighborhoods.find((n) => n.slug === slug);
