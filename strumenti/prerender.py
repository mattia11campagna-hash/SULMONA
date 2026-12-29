#!/usr/bin/env python3
"""
Pre-rendering di Tempora Vitae.

Il sito costruisce i testi nel browser con contenuti.js (rendering lato client).
Questo script apre index.html ed en.html in Chrome senza interfaccia, aspetta che
contenuti.js abbia riempito la pagina e scrive gli stessi contenuti direttamente
dentro i file HTML. Così la pagina arriva già completa anche a chi non esegue
JavaScript (motori di ricerca, anteprime dei link, lettori senza JS).
All'apertura contenuti.js riscrive gli stessi contenuti: per chi visita il sito
non cambia nulla.

Uso, dalla cartella del sito:   python3 strumenti/prerender.py
Va rilanciato ogni volta che si modifica contenuti.js.
Richiede: pip install playwright  (e un Chrome o Chromium installato)
"""
import re, sys, pathlib
from playwright.sync_api import sync_playwright

SITO = pathlib.Path(__file__).resolve().parent.parent
PAGINE = ["index.html", "en.html"]

# contenitori che contenuti.js riempie per intero (innerHTML / textContent)
ID = ["ap-citta", "ap-titolo", "ap-sottotitolo", "ap-data", "intro-testo",
      "percorso-dati", "percorso-lista", "tappe", "anche-citta", "dintorni",
      "info-accessibile", "necessita-titolo", "necessita-sotto", "necessita-voci",
      "info-abbigliamento", "info-escursione", "scheda-titolo", "scheda-voci",
      "info-portare", "info-non-portare", "confetto-testo", "confetto-punti",
      "confetto-media", "eventi-elenco", "piede-titolo", "menu-tappe",
      "nota-progetto", "social", "partecipanti", "menu-nota", "anno"]
# contenitori riconosciuti dalla classe, nell'ordine in cui compaiono
CLASSI = ["maps-note", "avviso-meteo"]
# link a cui contenuti.js assegna l'indirizzo
LINK = ["link-maps", "link-cimitero"]

def pulisci(h):
    # stati che dipendono dallo scorrimento o dalla riproduzione: li rimette il JS
    h = re.sub(r'(class="[^"]*?)\s*\bvisibile\b', r"\1", h)
    return h

def contenuto(src, inizio):
    """Posizioni (a, b) del contenuto del tag che inizia in `inizio`."""
    m = re.compile(r"<([a-zA-Z0-9]+)\b[^>]*>").match(src, inizio)
    tag = m.group(1).lower(); a = m.end()
    if tag in ("img", "br", "input", "source", "meta", "link"): return a, a
    prof, pat = 1, re.compile(rf"<(/?){tag}\b[^>]*?(/?)>", re.I)
    for t in pat.finditer(src, a):
        if t.group(2): continue
        prof += -1 if t.group(1) else 1
        if prof == 0: return a, t.start()
    raise ValueError(f"tag <{tag}> non chiuso")

def apri_tag(src, inizio):
    return re.compile(r"<[a-zA-Z0-9]+\b[^>]*>").match(src, inizio)

def blocca(route):
    u = route.request.url
    if u.startswith("file://"): return route.continue_()
    return route.abort()

def main():
    with sync_playwright() as p:
        exe = None
        for c in ("/usr/bin/google-chrome", "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"):
            if pathlib.Path(c).exists(): exe = c; break
        b = p.chromium.launch(executable_path=exe) if exe else p.chromium.launch()
        for nome in PAGINE:
            f = SITO / nome
            pg = b.new_page(viewport={"width": 1280, "height": 900})
            errori = []; pg.on("pageerror", lambda e: errori.append(str(e)))
            pg.route("**/*", blocca)
            pg.goto(f.as_uri()); pg.wait_for_timeout(2000)
            if errori: sys.exit(f"{nome}: errore JavaScript, niente modifiche: {errori}")
            dati = pg.evaluate("""([ID, CLASSI, LINK]) => ({
              id: Object.fromEntries(ID.map(i => [i, document.getElementById(i) ? document.getElementById(i).innerHTML : null])),
              classi: Object.fromEntries(CLASSI.map(c => [c, [...document.querySelectorAll('.' + c)].map(e => e.innerHTML)])),
              link: Object.fromEntries(LINK.map(c => [c, [...document.querySelectorAll('a.' + c)].map(e => e.getAttribute('href'))]))
            })""", [ID, CLASSI, LINK])
            pg.close()
            src = f.read_text(encoding="utf-8")
            sost = []  # (a, b, testo)
            for i in ID:
                m = re.search(rf'<[a-zA-Z0-9]+\b[^>]*\bid="{re.escape(i)}"[^>]*>', src)
                if not m or dati["id"][i] is None: continue
                a, z = contenuto(src, m.start()); sost.append((a, z, pulisci(dati["id"][i])))
            for c in CLASSI:
                ms = [m for m in re.finditer(rf'<[a-zA-Z0-9]+\b[^>]*\bclass="(?:[^"]*\s)?{c}(?:\s[^"]*)?"[^>]*>', src)]
                for m, h in zip(ms, dati["classi"][c]):
                    a, z = contenuto(src, m.start()); sost.append((a, z, pulisci(h)))
                    if c == "avviso-meteo" and " hidden" in m.group(0):
                        k = m.start() + m.group(0).index(" hidden"); sost.append((k, k + 7, ""))
            for c in LINK:
                ms = [m for m in re.finditer(rf'<a\b[^>]*\bclass="(?:[^"]*\s)?{c}(?:\s[^"]*)?"[^>]*>', src)]
                for m, href in zip(ms, dati["link"][c]):
                    if not href: continue
                    t = m.group(0); h = re.search(r'href="[^"]*"', t)
                    if h: sost.append((m.start() + h.start(), m.start() + h.end(), f'href="{href.replace("&", "&amp;").replace(chr(34), "&quot;")}"'))
            # le sostituzioni non si sovrappongono: applicarle dalla fine
            sost.sort(key=lambda x: x[0], reverse=True)
            prima = None
            for a, z, t in sost:
                if prima is not None and z > prima: sys.exit(f"{nome}: sostituzioni sovrapposte")
                src = src[:a] + t + src[z:]; prima = a
            f.write_text(src, encoding="utf-8")
            print(f"{nome}: {len(sost)} parti scritte nella pagina")
        b.close()

if __name__ == "__main__":
    main()
