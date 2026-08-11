export type Article = {
  slug: string;
  title: string;
  dek: string;
  date: string;
  category: string;
  readTime: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "why-we-cup-every-lot-three-times",
    title: "Why We Cup Every Lot Three Times",
    dek: "Green, first crack, and a week after roast — a coffee changes more than you'd think between the farm and your filter.",
    date: "2026-06-02",
    category: "Roasting",
    readTime: "6 min",
    body: [
      "Most of what a coffee will taste like is decided before it ever reaches our roaster — but not all of it, and the gap is where our job actually happens.",
      "We cup every incoming lot green-referenced, meaning we brew both the raw sample the importer sent and our own first roast, side by side, blind. If they don't agree, something happened in transit or storage, and we want to know before it's in your bag.",
      "The second cupping happens the day of roast, still ringing with CO2, mostly to check for defects a roast can't hide — baked, tipped, scorched. The third happens seven to ten days later, once the coffee has rested and the roast has actually settled into itself. That's the cupping that decides what goes on the shelf, because that's closest to how you'll actually drink it at home.",
      "It's slower than trusting the first cup. It also means the bag you buy tastes like the coffee we intended, not the coffee we happened to roast that morning.",
    ],
  },
  {
    slug: "grind-size-is-doing-more-than-you-think",
    title: "Grind Size Is Doing More Than You Think",
    dek: "Before you touch water temperature or ratio, get the grind right — it's the lever with the biggest swing.",
    date: "2026-05-14",
    category: "Brewing",
    readTime: "5 min",
    body: [
      "If a cup tastes sharp and hollow, the instinct is to reach for a different bean. Nine times out of ten, the fix is three clicks coarser on the grinder.",
      "Extraction is a race between water and coffee: too fine, and you pull the bitter, dry compounds out before the sweetness has a chance to catch up. Too coarse, and you're left with something thin that tastes like it's apologizing for itself.",
      "Our house rule for pour-over: start medium-coarse — think coarse sand, not table salt — and adjust from there in small steps, changing one variable at a time. Write it down. The dial-in you find on a Tuesday morning is worth repeating on a Wednesday.",
    ],
  },
  {
    slug: "the-case-for-buying-whole-origin-not-blends",
    title: "The Case for Buying Single-Origin, Not Blends",
    dek: "A blend hides inconsistency. A single lot has nowhere to hide — which is exactly the point.",
    date: "2026-04-22",
    category: "Sourcing",
    readTime: "4 min",
    body: [
      "Blends exist to solve a real problem: consistency, at scale, across seasons. That's a legitimate goal for a lot of roasters. It's just not ours.",
      "When you buy a single lot from us, you're tasting one farm's decisions — when they picked, how they processed, how long they dried it — with nothing to smooth it over. Some lots are stunning. Occasionally one is merely good. We'd rather show you the range honestly than average it out.",
      "It also means the Kintamani you buy in June and the Kintamani you buy in October might taste slightly different, because the season changed. We'll always tell you when that happens.",
    ],
  },
];
