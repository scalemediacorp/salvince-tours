// Single source of truth for business facts (NAP). Keep identical to the
// Google Business Profile, TripAdvisor and social profiles.
export const SITE = {
  name: 'Salvince Tours and Travel',
  shortName: 'Salvince Tours',
  url: 'https://salvincetoursandtravel.com',
  tagline: 'Uganda safaris, gorilla trekking and East Africa tours, run by a licensed local team in Kampala.',
  description:
    'Salvince Tours and Travel is a UTB-licensed Ugandan tour operator offering gorilla trekking in Bwindi, chimpanzee tracking in Kibale and wildlife safaris in Uganda, Kenya and Tanzania.',
  email: 'reservations@salvincetoursandtravel.com',
  phones: ['+256782382676', '+256704139086'],
  phonesDisplay: ['+256 782 382 676', '+256 704 139 086'],
  // TODO(confirm with Vincent): which number is on WhatsApp for tour bookings.
  whatsapp: '256782382676',
  address: {
    locality: 'Kampala',
    country: 'UG',
    countryName: 'Uganda',
  },
  languages: ['English', 'French', 'Spanish', 'German'],
  license: 'Uganda Tourism Board (UTB) licensed tour operator',
  social: {
    facebook: 'https://www.facebook.com/Salvincetours/',
  },
  currency: 'USD',
  // Existing Google tag on the WordPress site; keep it so GA4 history continues.
  gaId: 'GT-KVN7Q2KD',
} as const;

export const NAV = [
  { label: 'Uganda Safaris', href: '/tours/' },
  { label: 'Gorilla Trekking', href: '/gorilla-trekking-uganda/' },
  { label: 'Kenya', href: '/kenya-safaris/' },
  { label: 'Tanzania', href: '/tanzania-safaris/' },
  { label: 'Attractions', href: '/attractions/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'About', href: '/about-us/' },
] as const;

export const waLink = (text: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
