# dein-trocknungsteam.de — Astro-Projekt

## Lokal starten
npm install
npm run dev

## Neue Stadt hinzufügen
Neue Datei unter src/content/cities/ anlegen (Kopie einer bestehenden Stadt-Datei
als Vorlage), Frontmatter ausfüllen, dazu passende Seite unter src/pages/ anlegen
(kopiert eine bestehende Stadt-Seite und ändert nur "city.duesseldorf" auf den
neuen Slug).

## Neuen Blogartikel hinzufügen
Neue Datei unter src/content/blog/ anlegen. Erscheint automatisch auf /blog/.

## Deploy
Gehostet bei Hostinger. Jeder Push auf `main` geht automatisch online (Preset Astro,
`npm run build`, Ausgabeordner `dist`). Domain und E-Mail liegen bei IONOS.

Vorab eingeplante Blogartikel (`pubDate` in der Zukunft) veröffentlicht
`.github/workflows/scheduled-rebuild.yaml` nachts automatisch.

## IndexNow (Bing)
`.github/workflows/indexnow.yml` meldet nach jedem Push und einmal täglich neue und geänderte Seiten an Bing. Die Schlüsseldatei (32 Zeichen, `.txt`) in `public/` nicht löschen.
