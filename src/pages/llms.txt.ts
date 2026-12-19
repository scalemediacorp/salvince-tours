import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { TOURS, fmtUSD } from '../data/tours';
import { PARKS } from '../data/parks';

// Optional plain-text summary for AI tools. Not a ranking factor; it is cheap and keeps facts consistent.
export const GET: APIRoute = () => {
  const body = `# ${SITE.name}

> ${SITE.description}

- Based in: ${SITE.address.locality}, ${SITE.address.countryName}
- ${SITE.license}
- Phone: ${SITE.phonesDisplay.join(', ')}
- Email: ${SITE.email}
- Languages: ${SITE.languages.join(', ')}
- All prices: USD per person, private trips

## Safari packages
${TOURS.map((t) => `- [${t.title}](${SITE.url}/${t.slug}/): ${t.days} days, ${t.priceFrom ? 'from ' + fmtUSD(t.priceFrom) : 'price on request'}${t.permit ? `, ${t.permit} permit included` : ''}. ${t.summary}`).join('\n')}

## Park guides
${PARKS.map((p) => `- [${p.name}](${SITE.url}/attractions/${p.slug}/)`).join('\n')}

## Key pages
- [Gorilla trekking in Uganda](${SITE.url}/gorilla-trekking-uganda/)
- [Contact and quotes](${SITE.url}/contact-us/)
`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
