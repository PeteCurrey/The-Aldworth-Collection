export interface Property {
  slug: string;
  name: string;
  location: string;
  region: string;
  tagline: string;
  description: string;
  longDescription: string;
  image: string;
  gallery: string[];
  features: string[];
  priceFrom: number;
}

export const properties: Property[] = [
  {
    slug: "aldworth-manor",
    name: "Aldworth Manor",
    location: "The Cotswolds, England",
    region: "cotswolds",
    tagline: "The flagship estate",
    description:
      "Honeyed stone walls, walled gardens, and fireside evenings beneath beamed ceilings. The original Aldworth property and the heart of the collection.",
    longDescription:
      "Set within twelve acres of manicured gardens and ancient woodland, Aldworth Manor is where the collection began. A Grade II listed manor house dating to 1640, meticulously restored to balance period grandeur with contemporary comfort. Twenty-two suites, each individually designed, open onto views of the Windrush Valley. The kitchen garden supplies the two-rosette restaurant, and the cellar holds over 800 labels curated by our in-house sommelier.",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    ],
    features: ["22 Suites", "12 Acres", "Restaurant & Bar", "Spa", "Walled Garden", "Wine Cellar"],
    priceFrom: 495,
  },
  {
    slug: "the-townhouse",
    name: "The Aldworth Townhouse",
    location: "Mayfair, London",
    region: "london",
    tagline: "Georgian grandeur in the capital",
    description:
      "A Georgian townhouse reimagined for the modern traveller. Your private address in the heart of Mayfair, overlooking a quiet garden square.",
    longDescription:
      "Behind an unassuming Portland stone façade on a quiet Mayfair crescent lies the most intimate property in the collection. Just fourteen suites across five floors, each a masterclass in restrained luxury — hand-plastered walls, bespoke joinery, and artwork sourced from emerging London galleries. The ground-floor drawing room operates as a members-style lounge for guests, and our concierge team can arrange anything the capital has to offer.",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800&q=80",
      "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=800&q=80",
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80",
    ],
    features: ["14 Suites", "Drawing Room", "Garden Square", "Concierge", "Art Collection", "Private Dining"],
    priceFrom: 685,
  },
  {
    slug: "loch-alder-lodge",
    name: "Loch Alder Lodge",
    location: "Scottish Highlands",
    region: "highlands",
    tagline: "Where the landscape is the luxury",
    description:
      "Wild beauty and absolute stillness. A Highland retreat on the shores of its own private loch, ringed by ancient Caledonian pine.",
    longDescription:
      "Reached by a single-track road that winds through Glen Affric, Loch Alder Lodge is the most remote property in the collection — and the most transformative. Sixteen suites in the main lodge and three standalone bothies sit along the loch shore, each with floor-to-ceiling glass framing views of water and mountain. Days here are shaped by the landscape: guided hill walks, wild swimming, fly fishing, and stargazing from the outdoor hot tubs.",
    image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    ],
    features: ["16 Suites & 3 Bothies", "Private Loch", "Guided Walks", "Fly Fishing", "Wild Swimming", "Stargazing"],
    priceFrom: 425,
  },
  {
    slug: "grasmere-house",
    name: "Grasmere House",
    location: "The Lake District",
    region: "lakes",
    tagline: "Lakeside tranquility",
    description:
      "Fell-walking, wild swimming, and candlelit dinners by the water's edge. A Lake District retreat steeped in Romantic poetry and natural beauty.",
    longDescription:
      "Overlooking Grasmere lake from a gentle hillside, this Arts and Crafts house was reimagined in 2019 as the collection's most family-friendly property. Eighteen suites range from cosy doubles to a three-bedroom lakeside cottage. The boot room is stocked with maps, walking poles, and packed lunches; evenings centre on the oak-panelled dining room where the tasting menu celebrates Cumbrian produce.",
    image: "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
    ],
    features: ["18 Suites", "Lake Views", "Boot Room", "Tasting Menu", "Family Cottage", "Fell Guides"],
    priceFrom: 385,
  },
  {
    slug: "trevose-cliff-house",
    name: "Trevose Cliff House",
    location: "Cornwall, England",
    region: "cornwall",
    tagline: "Atlantic drama, coastal warmth",
    description:
      "Salt air, open fires, and seafood fresh from the harbour. A clifftop retreat where the Atlantic is the centrepiece.",
    longDescription:
      "Perched on the cliffs above Trevose Head, this former coastguard station has been transformed into a twelve-suite hotel of raw coastal beauty. Every room faces the sea. The kitchen works directly with Padstow's day boats, and the treatment rooms use seaweed and mineral-rich clays from the beach below. In winter, the drawing room fires and storm-watching make this the collection's most atmospheric property.",
    image: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      "https://images.unsplash.com/photo-1549294413-26f195200c16?w=800&q=80",
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&q=80",
    ],
    features: ["12 Suites", "Clifftop Setting", "Seafood Kitchen", "Sea Spa", "Storm Watching", "Coastal Walks"],
    priceFrom: 445,
  },
  {
    slug: "beechwood-hall",
    name: "Beechwood Hall",
    location: "The Chilterns",
    region: "chilterns",
    tagline: "A country escape, close to London",
    description:
      "Rolling hills and ancient beechwood. A country house hotel just an hour from London, perfect for weekend escapes and corporate retreats.",
    longDescription:
      "Set within the Chilterns Area of Outstanding Natural Beauty, Beechwood Hall is the newest addition to the collection — a Queen Anne house acquired in 2022 and opened after an eighteen-month restoration. Twenty suites, a glass-roofed orangery restaurant, and extensive conference facilities make it the collection's most versatile property, equally suited to romantic weekends and board-level retreats.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=85",
    gallery: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    ],
    features: ["20 Suites", "Orangery Restaurant", "Conference Facilities", "AONB Setting", "Woodland Walks", "Kitchen Garden"],
    priceFrom: 365,
  },
];
