"""Adds a price/booking box, WhatsApp link and mobile bar to static German guide pages. Idempotent."""
import json, re, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
stamp = re.search(r'const buildStamp = "([^"]+)"', (root / "tools/generate-site.mjs").read_text()).group(1)
cat = json.loads((root / "data/public-catalog.json").read_text())
routes = {r["id"]: r for r in cat["routes"]}
wa = cat["business"]["whatsapp"]
pages = {
    "flughafen-antalya-side-entfernung-fahrzeit": ("side", "Side"),
    "flughafen-antalya-alanya-entfernung-fahrzeit": ("alanya", "Alanya"),
    "flughafen-antalya-belek-entfernung-fahrzeit": ("belek", "Belek"),
    "flughafen-antalya-kemer-entfernung-fahrzeit": ("kemer", "Kemer"),
    "flughafen-antalya-lara-kundu-transferzeit": ("lara", "Lara"),
}
chat = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>'
for slug, (rid, name) in pages.items():
    f = root / "de/ratgeber" / slug / "index.html"
    h = f.read_text()
    r = routes[rid]; sedan = r["prices"]["standard-sedan"]; vip = r["prices"]["vip-van"]
    href = f"/de/{r['slugs']['de']}/#booking"
    box = (f'<aside class="guide-cta" data-guide-cta><div><strong>Privattransfer Flughafen Antalya – {name}: ab {sedan} €</strong>'
           f'<span>Sedan bis 3 Personen {sedan} € · VIP Van bis 6 Personen {vip} € · Preis pro Fahrzeug · bar in Euro nach der Fahrt · bis 24 h vorher kostenlos stornierbar</span></div>'
           f'<div class="guide-cta-actions"><a class="primary-btn" href="{href}">{name} Transfer buchen</a>'
           f'<a class="guide-cta-wa" href="https://wa.me/{wa}" target="_blank" rel="noopener">Per WhatsApp fragen</a></div></aside>')
    bar = (f'<div class="mobile-bar is-visible is-static" data-guide-bar><a class="mobile-bar-price" href="{href}">Preis ab {sedan} €</a>'
           f'<a class="mobile-bar-wa" href="https://wa.me/{wa}" target="_blank" rel="noopener">{chat}<span>WhatsApp</span></a></div>')
    h = re.sub(r'<aside class="guide-cta" data-guide-cta>.*?</aside>', '', h, flags=re.S)
    h = re.sub(r'<div class="mobile-bar is-visible is-static" data-guide-bar>.*?</div>', '', h, flags=re.S)
    h = re.sub(r'(<article class="(?:article|guide-card)">)', lambda m: m.group(1) + box, h, count=1)
    h = h.replace('</body>', bar + '</body>', 1)
    h = re.sub(r'/assets/site\.css\?v=[^"]+', f'/assets/site.css?v={stamp}', h)
    h = re.sub(r'"dateModified":"[^"]+"', '"dateModified":"2026-12-12"', h)
    assert 'data-guide-cta' in h and 'data-guide-bar' in h, slug
    f.write_text(h)

en_pages = {
    "antalya-airport-to-side-distance-transfer-time": ("side", "Side"),
    "antalya-airport-to-alanya-distance-transfer-time": ("alanya", "Alanya"),
    "antalya-airport-to-kemer-distance-transfer-time": ("kemer", "Kemer"),
    "antalya-airport-to-lara-kundu-transfer-time": ("lara", "Lara Beach"),
}
for slug, (rid, name) in en_pages.items():
    f = root / "blog" / slug / "index.html"
    h = f.read_text()
    r = routes[rid]; sedan = r["prices"]["standard-sedan"]; vip = r["prices"]["vip-van"]
    href = f"/{r['slugs']['en']}/#booking"
    box = (f'<aside class="guide-cta" data-guide-cta><div><strong>Antalya Airport to {name} private transfer: €{sedan}</strong>'
           f'<span>Sedan up to 3 people €{sedan} · VIP van up to 6 people €{vip} · price per vehicle · pay in cash in euros after the ride · free cancellation up to 24 h before pickup</span></div>'
           f'<div class="guide-cta-actions"><a class="primary-btn" href="{href}">Book {name} transfer</a>'
           f'<a class="guide-cta-wa" href="https://wa.me/{wa}" target="_blank" rel="noopener">Ask on WhatsApp</a></div></aside>')
    bar = (f'<div class="mobile-bar is-visible is-static" data-guide-bar><a class="mobile-bar-price" href="{href}">Price from €{sedan}</a>'
           f'<a class="mobile-bar-wa" href="https://wa.me/{wa}" target="_blank" rel="noopener">{chat}<span>WhatsApp</span></a></div>')
    h = re.sub(r'<aside class="guide-cta" data-guide-cta>.*?</aside>', '', h, flags=re.S)
    h = re.sub(r'<div class="mobile-bar is-visible is-static" data-guide-bar>.*?</div>', '', h, flags=re.S)
    h = re.sub(r'(</h1>\s*<p>.*?</p>)', lambda m: m.group(1) + box, h, count=1, flags=re.S)
    h = h.replace('</body>', bar + '</body>', 1)
    h = re.sub(r'/assets/site\.css\?v=[^"]+', f'/assets/site.css?v={stamp}', h)
    assert 'data-guide-cta' in h and 'data-guide-bar' in h, slug
    f.write_text(h)
print("guides enhanced:", len(pages) + len(en_pages))
