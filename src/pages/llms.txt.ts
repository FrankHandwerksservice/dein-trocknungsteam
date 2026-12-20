import { getCollection } from 'astro:content';

// llms.txt: kurze, maschinenlesbare Übersicht der Website für KI-Dienste.
// Wird bei jedem Build neu erzeugt; Artikel erscheinen erst ab ihrem Veröffentlichungsdatum.
export async function GET({ site }: { site: URL }) {
  const base = site.toString().replace(/\/$/, '');
  const services = await getCollection('services');
  const cities = (await getCollection('cities')).sort((a, b) => a.data.name.localeCompare(b.data.name, 'de'));
  const posts = (await getCollection('blog', ({ data }) => data.pubDate.valueOf() <= Date.now()))
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const lines = [
    '# Dein Trocknungsteam',
    '',
    '> Leckortung, Bautrocknung und Wasserschadensanierung aus einer Hand in Neuss, im Rhein-Kreis Neuss und Umgebung (u. a. Düsseldorf, Grevenbroich, Dormagen, Kaarst, Mönchengladbach, Krefeld). Dein Trocknungsteam ist eine Marke der Frank Handwerksservice GmbH, Am Alten Bach 93b, 41470 Neuss.',
    '',
    'Kontakt: Telefon +49 1578 5119191, E-Mail info@frank-handwerksservice.de. Geschäftsführer und Ansprechpartner: Philipp Frank.',
    '',
    '## Leistungen',
    '',
    ...services.map((s) => `- [${s.data.title}](${base}/${s.slug}/): ${s.data.metaDescription}`),
    `- [Leckortung in Neuss](${base}/leckortung/neuss/)`,
    `- [Leckortung in Düsseldorf](${base}/leckortung/duesseldorf/)`,
    `- [Bautrocknung in Neuss](${base}/bautrocknung/neuss/)`,
    `- [Wasserschaden in Neuss](${base}/wasserschaden-neuss/)`,
    '',
    '## Ratgeber',
    '',
    ...posts.map((p) => `- [${p.data.title}](${base}/${p.slug}/): ${p.data.metaDescription}`),
    '',
    '## Einsatzgebiete',
    '',
    `- [Übersicht aller Einsatzgebiete](${base}/einsatzgebiete/)`,
    ...cities.map((c) => `- [${c.data.name}](${base}/${c.slug}/)`),
    '',
    '## Unternehmen',
    '',
    `- [Über uns](${base}/ueber-uns/)`,
    `- [Impressum](${base}/impressum/)`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
