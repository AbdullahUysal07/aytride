#!/usr/bin/env python3
"""Idempotent: put the answer (km, minutes, price) into titles/snippets of guide pages that rank top-10."""
import re, pathlib, html
PAGES = {
 "de/ratgeber/flughafen-antalya-side-entfernung-fahrzeit/index.html": (
   "Flughafen Antalya – Side: 65 km, 60 Min | Transfer ab 58 €",
   "Entfernung Flughafen Antalya (AYT) – Side: ca. 65 km, Fahrzeit rund 60 Minuten. Privattransfer zum Festpreis ab 58 € pro Auto, Flugverfolgung, Zahlung bei Ankunft."),
 "de/ratgeber/flughafen-antalya-alanya-entfernung-fahrzeit/index.html": (
   "Flughafen Antalya – Alanya: 125 km, 2 Std. | Transfer ab 89 €",
   "Entfernung Flughafen Antalya (AYT) – Alanya: ca. 125 km, Fahrzeit rund 2 Stunden. Privattransfer zum Festpreis ab 89 € pro Auto, Flugverfolgung, Zahlung bei Ankunft."),
 "de/ratgeber/flughafen-antalya-belek-entfernung-fahrzeit/index.html": (
   "Flughafen Antalya – Belek: 35 km, 40 Min | Transfer ab 37 €",
   "Entfernung Flughafen Antalya (AYT) – Belek: ca. 35 km, Fahrzeit rund 40 Minuten. Privattransfer zum Festpreis ab 37 € pro Auto, Platz für Golfgepäck, Zahlung bei Ankunft."),
 "de/ratgeber/flughafen-antalya-kemer-entfernung-fahrzeit/index.html": (
   "Flughafen Antalya – Kemer: 58 km, 65 Min | Transfer ab 52 €",
   "Entfernung Flughafen Antalya (AYT) – Kemer: ca. 58 km, Fahrzeit rund 65 Minuten. Privattransfer zum Festpreis ab 52 € pro Auto, Flugverfolgung, Zahlung bei Ankunft."),
 "de/ratgeber/flughafen-antalya-lara-kundu-transferzeit/index.html": (
   "Flughafen Antalya – Lara: 14 km, 20 Min | Transfer ab 27 €",
   "Entfernung Flughafen Antalya (AYT) – Lara & Kundu: nur ca. 14 km, Fahrzeit rund 20 Minuten. Privattransfer zum Festpreis ab 27 € pro Auto, Zahlung bei Ankunft."),
 "blog/antalya-airport-to-lara-kundu-transfer-time/index.html": (
   "Antalya Airport to Lara: 14 km, 20 Min | Private Transfer €27",
   "Antalya Airport (AYT) to Lara and Kundu is about 14 km, roughly 20 minutes by car. Private transfer from €27 per car, flight tracking, pay on arrival."),
 "blog/antalya-airport-to-alanya-distance-transfer-time/index.html": (
   "Antalya Airport to Alanya: 125 km, 2 Hours | Transfer from €89",
   "Antalya Airport (AYT) to Alanya is about 125 km, around 2 hours by car. Private transfer from €89 per car, flight tracking, pay on arrival. Avsallar, Konakli, Mahmutlar."),
}
for path, (title, desc) in PAGES.items():
    p = pathlib.Path(path); s = p.read_text(encoding="utf-8")
    t = html.escape(title, quote=True); d = html.escape(desc, quote=True)
    s = re.sub(r"<title>[^<]*</title>", f"<title>{t}</title>", s, count=1)
    s = re.sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{d}">', s, count=1)
    s = re.sub(r'<meta property="og:title" content="[^"]*">', f'<meta property="og:title" content="{t}">', s, count=1)
    s = re.sub(r'<meta property="og:description" content="[^"]*">', f'<meta property="og:description" content="{d}">', s, count=1)
    s = re.sub(r'"dateModified":"[0-9-]+"', '"dateModified":"2026-12-14"', s, count=1)
    p.write_text(s, encoding="utf-8"); print("ok", path, len(title))
