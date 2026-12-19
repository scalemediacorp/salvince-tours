import imported from './imported.json';

export const fmtUSD = (n: number) => `$${n.toLocaleString('en-US')}`;

// Tour packages. `slug` MUST match the live WordPress URL so rankings carry over.
// Prices are per person in USD, from the live site on 2026-12-19.
// needsReview = itinerary/facts drafted by us; Vincent must confirm before launch.

export type Day = { day: string; title: string; body: string; stay?: string; meals?: string };
export type Faq = { q: string; a: string };
export type Tour = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  country: 'uganda' | 'kenya' | 'tanzania';
  kind?: 'safari' | 'excursion';
  types: ('gorilla' | 'chimpanzee' | 'wildlife' | 'hiking' | 'combo' | 'beach' | 'culture')[];
  days: number;
  nights: number;
  priceFrom?: number;
  parks: string[];
  start: string;
  end: string;
  summary: string;
  highlights: string[];
  itinerary: Day[];
  included: string[];
  excluded: string[];
  faqs: Faq[];
  accommodation?: string;
  bestTime?: string;
  /** Price per person by season and group size. Rows: label, then one cell per column. */
  priceTable?: { columns: string[]; rows: { label: string; cells: string[] }[] };
  permit?: 'gorilla' | 'chimpanzee';
  updated: string;
  groupSize?: string;
  /** Overview copy carried over from the old site (sanitised HTML). */
  overviewHtml?: string;
  featured?: boolean;
  needsReview?: boolean;
};

const STD_INCLUDED = [
  'Private 4x4 safari vehicle',
  'English-speaking driver-guide (French, Spanish and German on request)',
  'Accommodation as listed, full board',
  'Park entrance fees and activities listed',
  'Bottled drinking water throughout',
];
const STD_EXCLUDED = [
  'International flights and Uganda visa',
  'Tips for guides, porters and driver',
  'Drinks other than water, laundry and personal expenses',
  'Travel insurance',
];

const gorillaFaqs: Faq[] = [
  {
    q: 'How much is a gorilla permit in Uganda?',
    a: 'A gorilla trekking permit in Uganda is issued by the Uganda Wildlife Authority and is included in this package price. We book it for you as soon as you confirm, because permits sell out months ahead in peak season (June to September and December to February).',
  },
  {
    q: 'How fit do I need to be for gorilla trekking?',
    a: 'A trek takes 2 to 6 hours on steep, muddy forest trails. Average fitness is enough. You can hire a porter at the park gate to carry your bag and help on steep sections.',
  },
  {
    q: 'What is the minimum age for gorilla trekking?',
    a: 'Trekkers must be 15 years or older on the day of the trek. This is a Uganda Wildlife Authority rule.',
  },
];

export const TOURS: Tour[] = [
  {
    slug: '3-days-bwindi-gorilla-tour',
    title: '3 Days Bwindi Gorilla Trekking Safari',
    metaTitle: '3-Day Bwindi Gorilla Trekking Tour from $1,658 | Salvince Tours',
    metaDescription:
      'Trek mountain gorillas in Bwindi Impenetrable Forest on a private 3-day Uganda safari. Permit, lodge, meals and 4x4 transport included. From $1,658 per person.',
    country: 'uganda',
    types: ['gorilla'],
    days: 3,
    nights: 2,
    priceFrom: 1658,
    parks: ['Bwindi Impenetrable National Park'],
    start: 'Kampala or Entebbe',
    end: 'Kampala or Entebbe',
    summary:
      'The shortest way to stand an arm\'s length from a wild mountain gorilla family. Drive through the green hills of southwest Uganda, spend an hour with a habituated gorilla group in Bwindi, and be back in Kampala on day three.',
    highlights: [
      'One gorilla trekking permit per person, booked by us',
      'One full hour with a habituated mountain gorilla family',
      'Two nights in a lodge on the edge of the forest, full board',
      'Picnic lunch box in the jungle on trekking day',
    ],
    itinerary: [
      { day: 'Day 1', title: 'Kampala to Bwindi', body: 'Pick-up from your hotel or Entebbe airport and drive southwest through Masaka and Mbarara, with a stop at the Equator. Arrive at your lodge on the edge of Bwindi in the late afternoon.', stay: 'Lodge near Bwindi', meals: 'Lunch, dinner' },
      { day: 'Day 2', title: 'Gorilla trekking in Bwindi', body: 'Early breakfast, then a briefing by Uganda Wildlife Authority rangers. Trek into the forest with your packed lunch to find your assigned gorilla family and spend one hour with them.', stay: 'Lodge near Bwindi', meals: 'Breakfast, lunch box, dinner' },
      { day: 'Day 3', title: 'Bwindi to Kampala', body: 'After breakfast, drive back to Kampala or Entebbe, arriving in the evening.', meals: 'Breakfast, lunch' },
    ],
    included: ['Gorilla trekking permit (one per person)', ...STD_INCLUDED, 'Picnic jungle lunch box'],
    excluded: ['Porter fees at the trailhead', ...STD_EXCLUDED],
    faqs: gorillaFaqs,
    featured: true,
    needsReview: true,
    permit: 'gorilla',
    updated: '2026-12-19',
    accommodation: 'Two nights in a mid-range lodge on the edge of Bwindi Impenetrable Forest, full board. Upgrades to luxury lodges are available on request.',
    bestTime: 'Gorilla treks run all year. The drier months, June to September and December to February, have firmer trails and are the busiest, so book permits early. March to May and October to November are wetter, greener and quieter.',
  },
  {
    slug: '3-days-queen-elizabeth-national-park-wildlife-safari',
    title: '3 Days Queen Elizabeth National Park Wildlife Safari',
    metaTitle: '3-Day Queen Elizabeth National Park Safari from $908 | Salvince Tours',
    metaDescription:
      'Game drives, a Kazinga Channel boat cruise and tree-climbing lions in Ishasha on a private 3-day Queen Elizabeth National Park safari. From $908 per person.',
    country: 'uganda', types: ['wildlife'], days: 3, nights: 2, priceFrom: 908,
    parks: ['Queen Elizabeth National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'Uganda\'s most visited savanna park in three days: elephants, buffalo and hippos along the Kazinga Channel, and the chance to see lions resting in fig trees.',
    highlights: ['Kazinga Channel boat cruise', 'Morning and evening game drives', 'Chance of tree-climbing lions'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, updated: '2026-12-19',
  },
  {
    slug: '3-days-kibale-chimps-safari',
    title: '3 Days Kibale Chimpanzee Trekking Safari',
    metaTitle: '3-Day Kibale Chimpanzee Trekking Safari from $1,085 | Salvince Tours',
    metaDescription: 'Track wild chimpanzees in Kibale Forest, the primate capital of the world, on a private 3-day Uganda safari. From $1,085 per person.',
    country: 'uganda', types: ['chimpanzee'], days: 3, nights: 2, priceFrom: 1085,
    parks: ['Kibale National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'Follow a habituated chimpanzee community through Kibale Forest and walk the Bigodi Wetland in search of birds and monkeys.',
    highlights: ['Chimpanzee tracking permit', 'Bigodi Wetland walk', 'Crater lakes of Fort Portal'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, permit: 'chimpanzee', updated: '2026-12-19',
  },
  {
    slug: '3-days-murchison-falls-safari',
    title: '3 Days Murchison Falls Safari',
    metaTitle: '3-Day Murchison Falls Safari from $800 | Salvince Tours',
    metaDescription: 'See the Nile force through a 7-metre gorge, track rhinos at Ziwa and go on game drives in Murchison Falls National Park. 3 days from $800 per person.',
    country: 'uganda', types: ['wildlife'], days: 3, nights: 2, priceFrom: 800,
    parks: ['Murchison Falls National Park', 'Ziwa Rhino Sanctuary'], start: 'Kampala', end: 'Kampala',
    summary: 'Uganda\'s largest park: the falls, a Nile boat cruise, giraffe and lion on the northern plains, and rhino tracking on the way.',
    highlights: ['Rhino tracking at Ziwa', 'Nile boat cruise to the bottom of the falls', 'Hike to the top of Murchison Falls'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], featured: true, needsReview: true, updated: '2026-12-19',
  },
  {
    slug: '5-days-uganda-wilderness-and-chimpanzee-trekking-safari',
    title: '5 Days Queen Elizabeth and Kibale Chimpanzee Safari',
    metaTitle: '5-Day Uganda Chimpanzee & Wildlife Safari from $2,388 | Salvince Tours',
    metaDescription: 'Combine chimpanzee trekking in Kibale with game drives and a boat cruise in Queen Elizabeth National Park. Private 5-day Uganda safari from $2,388 per person.',
    country: 'uganda', types: ['chimpanzee', 'wildlife', 'combo'], days: 5, nights: 4, priceFrom: 2388,
    parks: ['Kibale National Park', 'Queen Elizabeth National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'Primates and savanna in one trip: chimpanzees in Kibale, then elephants, lions and hippos in Queen Elizabeth.',
    highlights: ['Chimpanzee tracking in Kibale', 'Kazinga Channel boat cruise', 'Game drives in Queen Elizabeth'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, permit: 'chimpanzee', updated: '2026-12-19',
  },
  {
    slug: '5-days-gorilla-tracking-and-queen-elizabeth-uganda-safari',
    title: '5 Days Gorilla Trekking and Queen Elizabeth Safari',
    metaTitle: '5-Day Gorilla Trekking & Queen Elizabeth Safari from $2,225 | Salvince Tours',
    metaDescription: 'Mountain gorillas in Bwindi plus game drives and a boat cruise in Queen Elizabeth National Park. Private 5-day Uganda safari from $2,225 per person.',
    country: 'uganda', types: ['gorilla', 'wildlife', 'combo'], days: 5, nights: 4, priceFrom: 2225,
    parks: ['Queen Elizabeth National Park', 'Bwindi Impenetrable National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'Our most booked combination: savanna wildlife in Queen Elizabeth and a gorilla trek in Bwindi, linked by the Ishasha sector.',
    highlights: ['Gorilla trekking permit', 'Kazinga Channel boat cruise', 'Ishasha tree-climbing lions'],
    itinerary: [], included: ['Gorilla trekking permit (one per person)', ...STD_INCLUDED], excluded: STD_EXCLUDED, faqs: gorillaFaqs, featured: true, needsReview: true, permit: 'gorilla', updated: '2026-12-19',
  },
  {
    slug: '7-days-uganda-wildlife-safari',
    title: '7 Days Uganda Wildlife Safari',
    metaTitle: '7-Day Uganda Wildlife Safari from $3,146 | Salvince Tours',
    metaDescription: 'A week across Uganda\'s best parks with game drives, boat cruises and primate tracking. Private 7-day safari from $3,146 per person.',
    country: 'uganda', types: ['wildlife', 'combo'], days: 7, nights: 6, priceFrom: 3146,
    parks: ['Queen Elizabeth National Park', 'Kibale National Park', 'Bwindi Impenetrable National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'A full week to see Uganda properly, at a relaxed pace.',
    highlights: ['Game drives', 'Boat cruises', 'Primate tracking'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, updated: '2026-12-19',
  },
  {
    slug: '12-days-best-of-uganda-safari',
    title: '12 Days Best of Uganda Safari',
    metaTitle: '12-Day Best of Uganda Safari from $3,970 | Salvince Tours',
    metaDescription: 'Gorillas, chimpanzees, Murchison Falls and Queen Elizabeth in one 12-day private Uganda safari. From $3,970 per person.',
    country: 'uganda', types: ['gorilla', 'chimpanzee', 'wildlife', 'combo'], days: 12, nights: 11, priceFrom: 3970,
    parks: ['Murchison Falls National Park', 'Kibale National Park', 'Queen Elizabeth National Park', 'Bwindi Impenetrable National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'Every highlight of the Pearl of Africa in one trip.',
    highlights: ['Gorilla and chimpanzee tracking', 'Murchison Falls', 'Queen Elizabeth game drives'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, updated: '2026-12-19',
  },
  {
    slug: '16-days-pearl-of-africa-safaris',
    title: '16 Days Pearl of Africa Safari',
    metaTitle: '16-Day Pearl of Africa Uganda Safari from $7,813 | Salvince Tours',
    metaDescription: 'The complete Uganda journey over 16 days: gorillas, chimpanzees, savanna parks, lakes and the Nile. Private safari from $7,813 per person.',
    country: 'uganda', types: ['gorilla', 'chimpanzee', 'wildlife', 'combo'], days: 16, nights: 15, priceFrom: 7813,
    parks: ['Bwindi Impenetrable National Park', 'Kibale National Park', 'Queen Elizabeth National Park', 'Murchison Falls National Park', 'Lake Mburo National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'Our grand tour of Uganda for travellers with time to go deep.',
    highlights: ['Gorillas and chimpanzees', 'Five national parks', 'Source of the Nile'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, updated: '2026-12-19',
  },
  {
    slug: '9-days-rwenzori-mountain-climbing-safari',
    title: '9 Days Rwenzori Mountain Climbing Safari',
    metaTitle: '9-Day Rwenzori Mountains Climbing Safari | Salvince Tours',
    metaDescription: 'Climb the Mountains of the Moon on a guided 9-day Rwenzori trek in western Uganda. Ask us for a quote.',
    country: 'uganda', types: ['hiking'], days: 9, nights: 8,
    parks: ['Rwenzori Mountains National Park'], start: 'Kampala', end: 'Kampala',
    summary: 'A guided trek into the glaciers and giant plants of the Mountains of the Moon.',
    highlights: ['Guided Rwenzori trek', 'Mountain huts', 'Afro-alpine scenery'],
    itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [], needsReview: true, updated: '2026-12-19',
  },
];
// Note: 16-day nights listed as 9 on the live site; likely a typo. Using 15. Confirm with Vincent.

// ---- Stubs for kept URLs. Content comes from the WordPress content import. ----
const stub = (slug: string, title: string, country: Tour['country'], days: number, nights: number, types: Tour['types'], parks: string[], extra: Partial<Tour> = {}): Tour => ({
  slug, title, country, days, nights, types, parks,
  metaTitle: `${title} | Salvince Tours`,
  metaDescription: `${title}: a private ${days}-day trip planned by Salvince Tours and Travel, a licensed operator in Kampala. Ask for dates and a free tailored quote.`,
  start: country === 'kenya' ? 'Nairobi' : country === 'tanzania' ? 'Zanzibar' : 'Kampala', end: country === 'kenya' ? 'Nairobi' : country === 'tanzania' ? 'Zanzibar' : 'Kampala',
  summary: '', highlights: [], itinerary: [], included: STD_INCLUDED, excluded: STD_EXCLUDED, faqs: [],
  updated: '2026-12-19', needsReview: true, kind: 'safari', ...extra,
});
const exc = (slug: string, title: string) => stub(slug, title, 'tanzania', 1, 0, ['beach'], ['Zanzibar'], { kind: 'excursion', included: ['Hotel pick-up and drop-off in Zanzibar', 'English-speaking guide', 'Entrance fees for the sites listed'], excluded: ['Tips', 'Drinks and personal expenses'] });

TOURS.push(
  stub('4-days-kidepo-valley-fly-in-safari', '4 Days Kidepo Valley Fly-in Safari', 'uganda', 4, 3, ['wildlife'], ['Kidepo Valley National Park']),
  stub('8-days-uganda-gorilla-and-wildlife-safari', '8 Days Uganda Gorilla and Wildlife Safari', 'uganda', 8, 7, ['gorilla', 'wildlife', 'combo'], ['Queen Elizabeth National Park', 'Bwindi Impenetrable National Park'], { permit: 'gorilla' }),
  stub('10-days-uganda-safari-wildlife-gorillas-and-chimpanzee-trek', '10 Days Uganda Safari: Wildlife, Gorillas and Chimpanzees', 'uganda', 10, 9, ['gorilla', 'chimpanzee', 'wildlife', 'combo'], ['Kibale National Park', 'Queen Elizabeth National Park', 'Bwindi Impenetrable National Park'], { permit: 'gorilla' }),
  stub('14-days-uganda-favorites-safari', '14 Days Uganda Favourites Safari', 'uganda', 14, 13, ['gorilla', 'chimpanzee', 'wildlife', 'combo'], ['Murchison Falls National Park', 'Kibale National Park', 'Queen Elizabeth National Park', 'Bwindi Impenetrable National Park']),
  stub('21-days-uganda-comprehensive-safari', '21 Days Uganda Comprehensive Safari', 'uganda', 21, 20, ['gorilla', 'chimpanzee', 'wildlife', 'combo'], ['Kidepo Valley National Park', 'Murchison Falls National Park', 'Kibale National Park', 'Queen Elizabeth National Park', 'Bwindi Impenetrable National Park']),
  stub('6-days-5-nights-kenya-classical', '6 Days Kenya Classic Safari', 'kenya', 6, 5, ['wildlife'], ['Maasai Mara National Reserve']),
  stub('7-days-6-nights-kenya-safari', '7 Days Kenya Safari', 'kenya', 7, 6, ['wildlife'], ['Maasai Mara National Reserve']),
  stub('8-days-7-nights-luxury-kenya-honeymoon', '8 Days Luxury Kenya Honeymoon Safari', 'kenya', 8, 7, ['wildlife', 'beach'], ['Maasai Mara National Reserve']),
  stub('8-days-7-nights-northern-kenya-safari-circuit', '8 Days Northern Kenya Safari Circuit', 'kenya', 8, 7, ['wildlife'], ['Samburu National Reserve']),
  stub('9-days-8-nights-kenya-bush-beach-safari', '9 Days Kenya Bush and Beach Safari', 'kenya', 9, 8, ['wildlife', 'beach'], ['Maasai Mara National Reserve']),
  stub('9-days-8-nights-samburu-classic-kenya-safari', '9 Days Samburu and Classic Kenya Safari', 'kenya', 9, 8, ['wildlife'], ['Samburu National Reserve', 'Maasai Mara National Reserve']),
  stub('15-days-14-nights-kenya-tanzaniagrand-safari', '15 Days Kenya and Tanzania Grand Safari', 'kenya', 15, 14, ['wildlife'], ['Maasai Mara National Reserve', 'Serengeti National Park']),
  exc('prison-island-tour-in-zanzibar', 'Prison Island Tour in Zanzibar'),
  exc('stone-town-tour-zanzibar', 'Stone Town Tour, Zanzibar'),
  exc('spice-plantation-tour-in-zanzibar', 'Spice Plantation Tour in Zanzibar'),
  exc('dolphin-tour', 'Dolphin Tour, Zanzibar'),
  exc('blue-safari-trip-zanzibar', 'Blue Safari Trip, Zanzibar'),
  exc('jozani-forest-tour-zanzibar', 'Jozani Forest Tour, Zanzibar'),
  exc('local-fishing-zanzibar', 'Local Fishing Trip, Zanzibar'),
  exc('zanzibar-village-tour', 'Zanzibar Village Tour'),
  exc('mnemba-atoll-trip', 'Mnemba Atoll Snorkelling Trip'),
  exc('sunset-dhow-cruise-zanzibar', 'Sunset Dhow Cruise, Zanzibar'),
  exc('pemba-island-tour', 'Pemba Island Tour'),
  exc('zanzibar-slave-tour', 'Zanzibar Slave Trade Heritage Tour'),
  exc('full-day-north-coast-relaxation', 'Full Day North Coast Relaxation, Zanzibar'),
  exc('nungwi-natural-aquarium-tour', 'Nungwi Natural Aquarium Tour'),
  exc('mafia-island', 'Mafia Island Trip'),
  exc('blue-lagoon-snorkeling', 'Blue Lagoon Snorkelling, Zanzibar'),
);

// ---- Merge content imported from the old WordPress site (scripts: importer). ----
// The tour page price wins over the stub; the old homepage listed some
// different prices (e.g. Murchison $800 vs $880): Vincent to confirm.
const IMP = (imported as any).tours as Record<string, any>;
const tidyItem = (s: string) => s.replace(/^Specialized bilingual guide$/i, 'Bilingual driver-guide').replace(/^Private Transport$/i, 'Private transport').replace(/^Entrance Fees$/i, 'Park entrance fees').replace(/^Any Private Expenses$/i, 'Personal expenses').replace(/^Room Service Fees$/i, 'Room service').replace(/^Guide Service Fee$/i, 'Tips for the guide').replace(/^Driver Service Fee$/i, 'Tips for the driver');
for (const t of TOURS) {
  const im = IMP[t.slug];
  if (!im) continue;
  t.priceFrom = im.priceFrom;
  t.groupSize = im.groupSize ?? undefined;
  const junkOverview = /Remove entrance fees/i.test(im.overviewHtml);
  if (im.overviewHtml && !junkOverview) t.overviewHtml = im.overviewHtml;
  const isStub = !t.summary;
  if (isStub && t.overviewHtml) {
    const plain = t.overviewHtml.replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
    const first = plain.match(/^.{40,220}?[.!?](\s|$)/)?.[0] ?? plain.slice(0, 180);
    t.summary = first.trim();
  }
  if (isStub) {
    if (im.included?.length) t.included = [...(t.permit === 'gorilla' ? ['Gorilla trekking permit (one per person)'] : []), ...im.included.map(tidyItem)];
    if (im.excluded?.length) t.excluded = im.excluded.map(tidyItem);
    const price = fmtUSD(t.priceFrom!);
    const mt = `${t.title} from ${price} | Salvince Tours`;
    t.metaTitle = mt.length <= 65 ? mt : `${t.title} from ${price}`;
    t.metaDescription = im.metaDescription && im.metaDescription.length > 110
      ? im.metaDescription
      : t.kind === 'excursion'
        ? `${t.title} with hotel pick-up and a local guide, from ${price} per person. Book it alone or add it to your East Africa safari with Salvince Tours.`
        : `${t.title}: a private ${t.days}-day safari from ${price} per person, planned by a licensed Kampala operator. Ask for dates and a free tailored quote.`;
  }
}

export const toursFor = (country: Tour['country'], kind: Tour['kind'] = 'safari') => TOURS.filter((t) => t.country === country && (t.kind ?? 'safari') === kind);
export const tourUrl = (t: Tour) => `/${t.slug}/`;
