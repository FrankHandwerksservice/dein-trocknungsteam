#!/usr/bin/env python3
"""Meldet neue, geänderte und entfernte Seiten per IndexNow an Bing und weitere Suchmaschinen.

Liest die Live-Sitemap, bildet je Seite einen Fingerabdruck aus Titel, Beschreibung und
sichtbarem Text und meldet nur, was sich seit dem letzten Lauf geändert hat. (Das lastmod der
Sitemap taugt dafür nicht: Es wird bei jedem Bau für alle Seiten neu gesetzt.)
Google nimmt an IndexNow nicht teil.

Umgebung: SEITE (z. B. https://www.example.de), SITEMAP (Pfad), SCHLUESSEL, STAND (Datei)
"""
import hashlib, json, os, re, sys, time, urllib.error, urllib.request
from urllib.parse import urlsplit

SEITE = os.environ["SEITE"].rstrip("/")
SITEMAP = os.environ.get("SITEMAP", "/sitemap.xml")
SCHLUESSEL = os.environ["SCHLUESSEL"]
STAND = os.environ.get("STAND", "indexnow-stand.json")
ZIEL = os.environ.get("ZIEL", "https://api.indexnow.org/indexnow")
VERSUCHE = int(os.environ.get("VERSUCHE", "10"))
HOST = urlsplit(SEITE).netloc


def hole(url):
    """(Status, Text); Status 0 = nicht erreichbar."""
    anfrage = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; IndexNow-Meldung)", "Cache-Control": "no-cache"})
    try:
        with urllib.request.urlopen(anfrage, timeout=30) as a:
            return a.status, a.read().decode("utf-8", "replace")
    except urllib.error.HTTPError as f:
        return f.code, ""
    except (urllib.error.URLError, OSError) as f:
        print(f"  nicht erreichbar: {url} ({f})")
        return 0, ""


def spaeter(grund):
    """Vorübergehende Störung (Website oder IndexNow kurz nicht erreichbar): kein Fehler.
    Der Stand wird nicht gespeichert, der nächste Lauf meldet alles nach."""
    print(f"::warning::{grund} – wird beim nächsten Lauf nachgeholt")
    sys.exit(0)


def sitemap_urls(url, tiefe=0):
    status, text = hole(url)
    if status != 200:
        spaeter(f"Sitemap {url}: HTTP {status}")
    orte = [o.strip().replace("&amp;", "&") for o in re.findall(r"<loc>(.*?)</loc>", text, re.S)]
    if "<sitemapindex" in text and tiefe < 2:
        return [u for o in orte for u in sitemap_urls(o, tiefe + 1)]
    return orte


def fingerabdruck(html):
    kopf = re.findall(r"<title>.*?</title>|<meta[^>]+name=[\"']description[\"'][^>]*>", html, re.S | re.I)
    rumpf = re.search(r"<main\b.*?</main>", html, re.S | re.I) or re.search(r"<body\b.*</body>", html, re.S | re.I)
    text = re.sub(r"<(script|style)\b.*?</\1>", " ", rumpf.group(0) if rumpf else html, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    return hashlib.sha256(re.sub(r"\s+", " ", " ".join(kopf) + text).encode()).hexdigest()[:20]


def main():
    ort = f"{SEITE}/{SCHLUESSEL}.txt"
    for n in range(VERSUCHE):
        status, text = hole(ort)
        if status == 200 and text.strip() == SCHLUESSEL:
            break
        if n < VERSUCHE - 1:
            time.sleep(60)
    else:
        if status in (0, 403, 429) or status >= 500:
            spaeter(f"Schlüsseldatei nicht erreichbar: {ort} (HTTP {status})")
        sys.exit(f"Schlüsseldatei fehlt oder ist falsch: {ort} (HTTP {status})")

    alt = {}
    if os.path.exists(STAND):
        with open(STAND, encoding="utf-8") as d:
            alt = json.load(d)

    urls = [u for u in dict.fromkeys(sitemap_urls(SEITE + SITEMAP)) if urlsplit(u).netloc == HOST]
    if not urls:
        spaeter("Keine Seiten in der Sitemap gefunden")
    neu, melden = {}, []
    for u in urls:
        status, html = hole(u)
        if status != 200:
            print(f"  übersprungen, HTTP {status}: {u}")
            if u in alt:
                neu[u] = alt[u]
            continue
        neu[u] = fingerabdruck(html)
        if alt.get(u) != neu[u]:
            melden.append(u)
    for u in alt:
        if u not in urls and hole(u)[0] in (404, 410):
            melden.append(u)

    print(f"{len(urls)} Seiten in der Sitemap, {len(melden)} zu melden")
    for u in melden:
        print("  " + u)
    if melden:
        daten = json.dumps({"host": HOST, "key": SCHLUESSEL, "keyLocation": ort, "urlList": melden[:10000]}).encode()
        anfrage = urllib.request.Request(ZIEL, data=daten, headers={"Content-Type": "application/json; charset=utf-8"})
        try:
            with urllib.request.urlopen(anfrage, timeout=30) as a:
                print(f"IndexNow: HTTP {a.status}")
        except urllib.error.HTTPError as f:
            text = f.read()[:300].decode('utf-8', 'replace')
            if f.code == 429 or f.code >= 500:
                spaeter(f"IndexNow vorübergehend nicht verfügbar: HTTP {f.code} {text}")
            sys.exit(f"IndexNow hat abgelehnt: HTTP {f.code} {text}")
        except (urllib.error.URLError, OSError) as f:
            spaeter(f"IndexNow nicht erreichbar: {f}")
    # Erst nach erfolgreicher Meldung merken, sonst versucht es der nächste Lauf erneut.
    with open(STAND, "w", encoding="utf-8") as d:
        json.dump(neu, d, indent=0, sort_keys=True)


if __name__ == "__main__":
    main()
