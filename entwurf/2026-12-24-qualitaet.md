# Qualitätsprüfung – Nachholartikel Do 24.12.2026

**Artikel:** Wasserschaden in der Mietwohnung: Wer haftet, wer zahlt?
**Datei:** src/content/blog/wasserschaden-mietwohnung-wer-haftet-wer-zahlt.md
**Geprüft am:** 21.12.2026
**Ergebnis:** 90/100 – bestanden (nach einer gezielten Überarbeitung, keine K.-o.-Punkte)

## Keyword-Recherche (DataForSEO, Deutschland, de)

| Keyword | Suchvolumen/Monat |
| --- | --- |
| wasserschaden mietwohnung (Haupt-Keyword) | 880 |
| mietminderung wasserschaden | 2.900 |
| wasserschaden mietwohnung wer zahlt | 140 |
| wasserschaden wohnung wer zahlt | 70 |
| wasserschaden mietwohnung mietminderung | 40 |
| wasserschaden mieter | 40 |
| wasserschaden mietwohnung versicherung | 40 |
| wasserschaden vermieter | 30 |
| wasserschaden in mietwohnung wer haftet | 20 |
| wasserschaden mieter haftung | 10 |
| wasserschaden nachbar wer zahlt | 10 |

**SERP:** Die DataForSEO-SERP-Abfrage lief dreimal in eine Zeitüberschreitung (live/advanced, live/regular), die Aufgabe per task_post blieb „In Queue“. Suchabsicht und Top-Treffer deshalb per Websuche ermittelt: informationell, Recht und Versicherung aus Mietersicht (ERGO Rechtsportal, immowelt, VR-Bank, Berliner MieterGemeinschaft, ImmobilienScout24). „Weitere Fragen“ konnten nicht direkt abgerufen werden; typische Mieterfragen (Was tun? Wer haftet? Nachbar? Mietminderung? Strom der Trockner?) haben eigene H2-Abschnitte.

**Abgrenzung:** Die bestehenden Artikel zu Gebäude- und Hausratversicherung behandeln die Versicherungsseite allgemein, „Wasserschaden – was tun?“ die Sofortmaßnahmen. Dieser Artikel ordnet aus Sicht des Mietverhältnisses (Vermieter/Mieter/Nachbar, Anzeigepflicht, Mietminderung, Stromkosten) und verweist für Details dorthin. Der künftige Nachholartikel vom 07.01. (welche Versicherung zahlt / Ablehnung) wird nicht verlinkt.

## Bewertung

| Kategorie | Punkte |
| --- | --- |
| Inhalt/Nutzen | 27/30 |
| SEO inkl. interner Verlinkung | 23/25 |
| Vertrauen/E-E-A-T | 12/15 |
| Technik inkl. themen | 14/15 |
| Zitierbarkeit für KI | 14/15 |
| **Gesamt** | **90/100** |

Schwächste Kategorien: Vertrauen/E-E-A-T (12/15): die Quellenseiten waren per WebFetch nicht abrufbar (Netzwerk-Sperre), Fakten wurden über die Websuche gelesen und nur übernommen, wenn mehrere Treffer übereinstimmten; zwei der vier Quellen sind Ratgeberseiten (immowelt, Vattenfall). Inhalt/Nutzen (27/30): keine echten „Weitere Fragen“ aus der SERP.

## Faktencheck

- § 535 BGB: Vermieter erhält die Mietsache im vertragsgemäßen Zustand → mehrere Kommentar- und Kanzleiquellen übereinstimmend. ✔
- § 536c BGB: unverzügliche Mängelanzeige; bei Unterlassen Schadensersatz, Minderung/Kündigung ausgeschlossen, soweit keine Abhilfe möglich; keine Nachforschungspflicht → Haufe. ✔
- § 536 BGB: Minderung kraft Gesetzes, unerhebliche Beeinträchtigung zählt nicht, auch ohne Verschulden des Vermieters → Haufe-Kommentar, fachanwalt.de, immowelt. ✔
- Hausrat = eigene Sachen, Haftpflicht = fremdes Eigentum, beide nötig; Beispiel Waschmaschine Samstagmorgen + Wochenende als grob fahrlässig; Meldung „unverzüglich“ → Verbraucherzentrale. ✔
- Stromkosten der Trocknung gehören zur Schadensbeseitigung, Erstattung möglich → Vattenfall, Berliner Mieterverein (Suchergebnisse). ✔ (ohne Aktenzeichen formuliert)
- Keine Preise, keine Prozentsätze, keine Statistiken, keine Kundenaussagen. Versicherungsaussagen mit „hängt vom Vertrag ab“. ✔
- Firmenaussage „Trockner mit eingebautem Stromzähler“ gestrichen (nicht belegt) und neutral formuliert.

## Checklisten

- claude-blog (blog-delivery-contract.md, agents/blog-reviewer.md) und humanizer (SKILL.md) gelesen, nichts ausgeführt.
- Humanizer-Muster auf Deutsch geprüft: keine Einleitungsfloskeln, keine Dreierketten als Stilmittel, 5 Gedankenstriche auf ca. 1.090 Wörter, Satzlängen gemischt, keine Werbeadjektive. Ein Satz mit unbelegtem „Viele Mieter …“ ersetzt.

## Technik

- Frontmatter passt zu src/content/config.ts; themen: versicherung, kosten, soforthilfe.
- Titel 56 Zeichen, metaDescription 153 Zeichen, pubDate/dateModified 2026-12-24.
- Titelbild /images/archiv/luftentfeuchter-ventilatoren-wohnraum.webp (eigenes Bild, bisher unbenutzt, nicht in den letzten 4 Artikeln).
- Bild im Text und GBP: /images/archiv/feuchtemessung-bad-messgeraet.webp (Lizenzbild, Person nicht als Mitarbeiter bezeichnet).
- `npm ci && npm run build` fehlerfrei (71 Seiten); dist/wasserschaden-mietwohnung-wer-haftet-wer-zahlt/ existiert noch nicht.

## Gesetzte interne Links (alle in dist/ vorhanden)

1. /gebaeudeversicherung-bei-wasserschaden-wer-zahlt-was/ – „Gebäudeversicherung bei Wasserschaden“
2. /wasserschaden-was-tun-erste-schritte/ – „Wasserschaden – was tun?“
3. /hausratversicherung-wasserschaden-was-zahlt-sie/ – „Hausratversicherung bei Wasserschaden“
4. /leckortung/ – „zerstörungsfreien Leckortung“ (Leistungsseite)
5. /wer-zahlt-die-bautrocknung-nach-einem-wasserschaden/ – „Wer zahlt die Bautrocknung?“
6. /bautrocknung/ – „fachgerechten Bautrocknung“ (Leistungsseite)
