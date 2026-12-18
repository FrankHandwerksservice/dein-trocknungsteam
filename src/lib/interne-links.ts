// Automatische interne Verlinkung: Blogartikel tragen im Frontmatter „themen“.
// Daraus ergeben sich verwandte Artikel, die passende Leistungsseite und die
// Artikel-Listen auf den Leistungsseiten. Neue Artikel brauchen nur „themen“.
import { getCollection, type CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'blog'>;

export const LEISTUNGEN: Record<string, { href: string; label: string; themen: string[] }> = {
  leckortung: { href: '/leckortung/', label: 'Leckortung', themen: ['leckortung', 'fussbodenheizung', 'frost'] },
  bautrocknung: { href: '/bautrocknung/', label: 'Bautrocknung', themen: ['bautrocknung', 'estrich', 'schimmel'] },
  sanierung: { href: '/wiederherstellung/', label: 'Wasserschadensanierung', themen: ['sanierung', 'versicherung', 'schimmel'] },
  soforthilfe: { href: '/wasserschaden-neuss/', label: 'Wasserschaden-Soforthilfe', themen: ['soforthilfe'] },
};

export async function veroeffentlichteArtikel(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => data.pubDate.valueOf() <= Date.now());
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Passende Leistungsseite zum ersten Thema eines Artikels */
export function leistungFuer(themen: string[] = []) {
  for (const t of themen) {
    for (const l of Object.values(LEISTUNGEN)) if (l.themen.includes(t)) return l;
  }
  return undefined;
}

// Gleichstand fest, aber je Artikel unterschiedlich auflösen, damit nicht immer dieselben Artikel verlinkt werden
function mischwert(a: string, b: string) {
  let h = 0;
  for (const c of a + '|' + b) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return h;
}

/** Verwandte Artikel: möglichst viele gemeinsame Themen, bei Gleichstand gestreut */
export async function verwandteArtikel(slug: string, themen: string[] = [], anzahl = 3) {
  const alle = (await veroeffentlichteArtikel()).filter((p) => p.slug !== slug);
  const score = (p: Post) => (p.data.themen ?? []).filter((t) => themen.includes(t)).length;
  return alle
    .map((p) => ({ p, s: score(p), i: mischwert(slug, p.slug) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s || a.i - b.i)
    .slice(0, anzahl)
    .map(({ p }) => ({ slug: p.slug, title: p.data.title, excerpt: p.data.metaDescription }));
}

/** Artikel für eine Leistungsseite (nach Themen der Leistung, neueste zuerst) */
export async function artikelFuerLeistung(key: keyof typeof LEISTUNGEN, anzahl = 6) {
  const l = LEISTUNGEN[key];
  const alle = await veroeffentlichteArtikel();
  return alle
    .filter((p) => (p.data.themen ?? []).some((t) => l.themen.includes(t)))
    .slice(0, anzahl)
    .map((p) => ({ slug: p.slug, title: p.data.title, excerpt: p.data.metaDescription }));
}
