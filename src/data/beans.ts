export type Bean = {
  slug: string;
  name: string;
  origin: string;
  region: string;
  altitude: string;
  process: "Washed" | "Natural" | "Honey";
  roast: "Light" | "Medium" | "Dark";
  notes: string[];
  price: number;
  blurb: string;
  story: string;
  accent: "rust" | "moss" | "amber" | "roast";
};

export const beans: Bean[] = [
  {
    slug: "kintamani-sunrise",
    name: "Kintamani Sunrise",
    origin: "Indonesia",
    region: "Bangli, Bali",
    altitude: "1,250 masl",
    process: "Washed",
    roast: "Light",
    notes: ["Citrus zest", "Palm sugar", "Jasmine"],
    price: 145000,
    blurb: "Bright, floral, grown on volcanic soil beside clove and citrus trees.",
    story:
      "Farmed by the Subak Abian cooperative on the slopes of Gunung Batur, this lot is intercropped with citrus and clove — you taste it in the cup. We wash and dry it slow, over 14 days, to keep the florals intact.",
    accent: "amber",
  },
  {
    slug: "yirgacheffe-koke",
    name: "Yirgacheffe Koke",
    origin: "Ethiopia",
    region: "Gedeo Zone",
    altitude: "1,900 masl",
    process: "Natural",
    roast: "Light",
    notes: ["Blueberry", "Cacao nib", "Black tea"],
    price: 165000,
    blurb: "A heritage heirloom lot, sun-dried on raised beds for 21 days.",
    story:
      "Koke station sits at the edge of a forest reserve — heirloom trees, no irrigation, hand-sorted cherry. The natural process leaves it fruit-forward and winey, closer to a fermented berry than a roast.",
    accent: "rust",
  },
  {
    slug: "huila-tolima",
    name: "Huila Tolima",
    origin: "Colombia",
    region: "Acevedo, Huila",
    altitude: "1,700 masl",
    process: "Honey",
    roast: "Medium",
    notes: ["Panela", "Red apple", "Almond"],
    price: 155000,
    blurb: "A family-run finca lot, honey-processed for body and sweetness.",
    story:
      "Third generation on the same hillside — Don Alirio picks only ripe cherry, pulps it same-day, and dries it with the mucilage still on. Round, syrupy, built for milk but good enough to drink black.",
    accent: "roast",
  },
  {
    slug: "toraja-highland",
    name: "Toraja Highland",
    origin: "Indonesia",
    region: "Tana Toraja",
    altitude: "1,600 masl",
    process: "Washed",
    roast: "Dark",
    notes: ["Dark chocolate", "Cedar", "Clove"],
    price: 150000,
    blurb: "Full-bodied, low-acid, roasted deep for a classic Sumatra-style cup.",
    story:
      "Grown among cassava and vegetable gardens on limestone hills. Wet-hulled the traditional way, then rested. We take it a shade past second crack to bring the cedar and clove forward.",
    accent: "moss",
  },
  {
    slug: "sidama-guji",
    name: "Sidama Guji",
    origin: "Ethiopia",
    region: "Guji Zone",
    altitude: "2,000 masl",
    process: "Washed",
    roast: "Light",
    notes: ["Bergamot", "Peach", "Honeysuckle"],
    price: 170000,
    blurb: "High-altitude, fully washed, closer to tea than coffee in the cup.",
    story:
      "One of the highest lots we buy. Cherry is floated, pulped within hours, and fermented 36 hours underwater before washing — a meticulous process that rewards a light hand on the roast.",
    accent: "amber",
  },
  {
    slug: "flores-bajawa",
    name: "Flores Bajawa",
    origin: "Indonesia",
    region: "Bajawa, Ngada",
    altitude: "1,450 masl",
    process: "Natural",
    roast: "Medium",
    notes: ["Dried fig", "Molasses", "Tobacco"],
    price: 148000,
    blurb: "Volcanic, earthy, dried whole on the cherry for deep sweetness.",
    story:
      "Grown in the shadow of Inerie volcano by smallholders who dry the cherry on woven mats, turning it by hand every hour. Dense, chewy, a house favorite for filter and moka pot alike.",
    accent: "rust",
  },
];

export const origins = Array.from(new Set(beans.map((b) => b.origin)));
export const roasts = Array.from(new Set(beans.map((b) => b.roast)));
export const processes = Array.from(new Set(beans.map((b) => b.process)));
