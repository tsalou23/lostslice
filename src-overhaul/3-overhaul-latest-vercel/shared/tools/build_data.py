"""Builds /shared/data/*.json for the Lost Slice merch pitch, plus the artwork panel and product thumbnails.

Run from the project folder with a Python that has Pillow:
    python -I shared/tools/build_data.py

SAMPLE data, flagged "sample": true with a _note: every price, product spec, the bar's opening hours, the email,
shipping terms and the map coordinates. Real: the products themselves (seen on @lost.slice), the address street,
the 24/7 machine, the slogan and the artwork. Artwork panels are the brand's own artwork shown flat because no
product photo exists (decided with the user, 2026-12-02); they are marked "kind": "artwork".
"""
import json, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'shared', 'data')
A = os.path.join(ROOT, 'assets')
os.makedirs(OUT, exist_ok=True)

try:
    from PIL import Image
except ImportError:
    Image = None

def L(en, el):
    return {"en": en, "el": el}

# ---------- artwork panels that do not exist yet as files ----------
def make_panels():
    if Image is None:
        print('Pillow missing: artwork panel and thumbnails not regenerated')
        return
    os.makedirs(os.path.join(A, 'products', 'thumbs'), exist_ok=True)
    # Black Logo Tee: the white chef mascot on tee black (the red-logo artwork is not on hand)
    out = os.path.join(A, 'products', 'art-tee-black.jpg')
    if not os.path.exists(out):
        ground = Image.new('RGB', (1000, 1000), (17, 17, 20))
        m = Image.open(os.path.join(A, 'crops', 'mascot-white.png')).convert('RGBA')
        m.thumbnail((560, 560))
        ground.paste(m, ((1000 - m.width) // 2, (1000 - m.height) // 2), m)
        ground.save(out, quality=88)

# ---------- artwork (the brand's own pieces; no named artist is invented) ----------
artwork = [
    dict(id="slogan", name=L("We Were Never Really Lost", "We Were Never Really Lost"),
         kind=L("Graffiti lettering", "Γκράφιτι γράμματα"),
         about=L("The bar's slogan in hand-tagged letters. It is painted on the bar sign and printed on the staff tees.",
                 "Το σύνθημα του μπαρ σε γράμματα tag. Είναι ζωγραφισμένο στην ταμπέλα του μπαρ και τυπωμένο στα μπλουζάκια του προσωπικού."),
         image="crops/slogan.png", imageOnDark="crops/slogan-white.png"),
    dict(id="mascot", name=L("The running chef", "Ο σεφ που τρέχει"),
         kind=L("Mascot, ink line", "Μασκότ, γραμμή μελανιού"),
         about=L("A chef sprinting with a pizza held high. He is on the lightbox outside, the pink boxes and the vending machine.",
                 "Ένας σεφ που τρέχει με μια πίτσα ψηλά. Είναι στο φωτεινό κουτί απ' έξω, στα ροζ κουτιά και στο μηχάνημα πίτσας."),
         image="crops/mascot.png", imageOnDark="crops/mascot-white.png"),
    dict(id="badge", name=L("Round badge", "Στρογγυλό σήμα"),
         kind=L("Logo badge", "Σήμα λογότυπου"),
         about=L("The chef inside a navy circle with a blue neon ring, the mark the bar uses as its profile picture.",
                 "Ο σεφ μέσα σε έναν μπλε σκούρο κύκλο με γαλάζιο δαχτυλίδι νέον, το σήμα που το μπαρ έχει για εικόνα προφίλ."),
         image="crops/badge.png", imageOnDark="crops/badge.png"),
    dict(id="checker", name=L("Checkerboard", "Καρό"),
         kind=L("Pattern", "Μοτίβο"),
         about=L("Pink and white, or black and white: the checkerboard on the boxes, the machine and the front of the bar.",
                 "Ροζ και άσπρο ή μαύρο και άσπρο: το καρό στα κουτιά, στο μηχάνημα και στην πρόσοψη του μπαρ."),
         image="crops/neon247.jpg", imageOnDark="crops/neon247.jpg"),
]
for a in artwork:
    a["artist"] = None
    a["_note"] = "Artist not credited on the account: ask Lost Slice who drew it before naming anyone."

# ---------- categories ----------
categories = [
    dict(id="tees", en="Tees", el="Μπλουζάκια", group="wear"),
    dict(id="hoodies", en="Hoodies", el="Φούτερ", group="wear"),
    dict(id="cups", en="Cups", el="Ποτήρια", group="bar"),
    dict(id="pizza-boxes", en="Pizza boxes", el="Κουτιά πίτσας", group="bar"),
    dict(id="accessories", en="Bags & stickers", el="Τσάντες & αυτοκόλλητα", group="goods"),
]

TEE_SIZES = ["S", "M", "L", "XL"]
def apparel(price, xl_extra=0):
    return [{"size": s, "price": price + (xl_extra if s == "XL" else 0)} for s in TEE_SIZES]
def one(price):
    return [{"size": "one", "price": price}]

def img(path, kind="photo"):
    return {"src": path, "kind": kind}

TEE_SPECS = [L("100% cotton, 180 g/m²", "100% βαμβάκι, 180 g/m²"), L("Screen-printed", "Μεταξοτυπία"),
             L("Regular fit, unisex", "Κανονική εφαρμογή, unisex")]

products = [
    dict(id="tee-never-lost", category="tees", artwork=["slogan"], isNew=True,
         title=L("“Never Really Lost” tee", "Μπλουζάκι Never Really Lost"),
         colour=L("White, navy print", "Λευκό, μπλε σκούρο τύπωμα"),
         desc=L("The tee the staff wear behind the bar: white, with the slogan tagged across the back in navy.",
                "Το μπλουζάκι που φοράει το προσωπικό πίσω από τη μπάρα: λευκό, με το σύνθημα σε μπλε σκούρο tag στην πλάτη."),
         sizes=apparel(32), specs=TEE_SPECS,
         images=[img("products/tee-white-back.jpg"), img("crops/tee-white-2.jpg", "artwork"), img("ig/hl-friends_07.png")]),
    dict(id="tee-black-logo", category="tees", artwork=["mascot"], isNew=True,
         title=L("Black logo tee", "Μαύρο μπλουζάκι με λογότυπο"),
         colour=L("Black, logo on the chest", "Μαύρο, λογότυπο στο στήθος"),
         desc=L("Black, with the Lost Slice logo small on the chest. Worn by the crew on party nights.",
                "Μαύρο, με το λογότυπο του Lost Slice μικρό στο στήθος. Το φοράει η ομάδα στα πάρτι."),
         sizes=apparel(30), specs=TEE_SPECS,
         images=[img("products/art-tee-black.jpg", "artwork"), img("ig/reels_01_DgcnMLOIsct_night-graffiti_frame4.png")]),
    dict(id="hoodie-badge", category="hoodies", artwork=["badge"], isNew=True,
         title=L("Round badge hoodie", "Φούτερ με στρογγυλό σήμα"),
         colour=L("Navy, badge on the back", "Μπλε σκούρο, σήμα στην πλάτη"),
         desc=L("A heavy navy hoodie with the round chef badge large on the back. For the walk home at sunrise.",
                "Βαρύ μπλε σκούρο φούτερ με το στρογγυλό σήμα του σεφ μεγάλο στην πλάτη. Για τη βόλτα για το σπίτι το ξημέρωμα."),
         sizes=apparel(69, 4),
         specs=[L("80% cotton, 20% polyester, 320 g/m²", "80% βαμβάκι, 20% πολυεστέρας, 320 g/m²"),
                L("Brushed fleece inside", "Χνουδωτό εσωτερικό"), L("Relaxed fit, unisex", "Χαλαρή εφαρμογή, unisex")],
         images=[img("crops/hoodie-render.jpg", "artwork"), img("crops/badge.png", "artwork")]),
    dict(id="logo-cups", category="cups", artwork=["slogan", "mascot"], isNew=False,
         title=L("Logo cups, set of 4", "Ποτήρια με λογότυπο, σετ 4"),
         colour=L("Clear, navy print", "Διάφανα, μπλε σκούρο τύπωμα"),
         desc=L("The clear cups the bar pours into, with the logo on one side and the slogan on the other.",
                "Τα διάφανα ποτήρια που σερβίρει το μπαρ, με το λογότυπο στη μία πλευρά και το σύνθημα στην άλλη."),
         sizes=one(14),
         specs=[L("Reusable polypropylene, 400 ml", "Επαναχρησιμοποιούμενο πολυπροπυλένιο, 400 ml"),
                L("Dishwasher safe, top rack", "Πλένονται στο πλυντήριο, πάνω ράφι"), L("Set of 4", "Σετ 4 τεμαχίων")],
         images=[img("products/cup-neon.jpg"), img("crops/cup-3.jpg"), img("crops/cup-4.jpg")]),
    dict(id="box-pink-chef", category="pizza-boxes", artwork=["mascot", "checker"], isNew=False,
         title=L("Pink chef pizza box", "Ροζ κουτί πίτσας με τον σεφ"),
         colour=L("Pink, red line drawing", "Ροζ, κόκκινο σχέδιο"),
         desc=L("The box the machine's pizzas come in, sent flat and empty. Pink, with the running chef and a checker edge.",
                "Το κουτί που βγάζει το μηχάνημα τις πίτσες, σταλμένο επίπεδο και άδειο. Ροζ, με τον σεφ που τρέχει και καρό μπορντούρα."),
         sizes=one(9),
         specs=[L("Corrugated card, 33 × 33 cm", "Κυματοειδές χαρτόνι, 33 × 33 εκ."), L("Ships flat, unused", "Αποστέλλεται επίπεδο, αχρησιμοποίητο"),
                L("Collectible, not for hot food", "Συλλεκτικό, όχι για ζεστό φαγητό")],
         images=[img("products/box-pink.jpg"), img("crops/box-1.jpg"), img("crops/box-render.jpg", "artwork")]),
    dict(id="box-checkered", category="pizza-boxes", artwork=["checker"], isNew=True,
         title=L("Checkered pizza box", "Καρό κουτί πίτσας"),
         colour=L("Black and white", "Ασπρόμαυρο"),
         desc=L("Black and white checkers all over, the box from the party-night stacks. Sent flat and empty.",
                "Ασπρόμαυρο καρό παντού, το κουτί από τις στοίβες των πάρτι. Σταλμένο επίπεδο και άδειο."),
         sizes=one(9),
         specs=[L("Corrugated card, 33 × 33 cm", "Κυματοειδές χαρτόνι, 33 × 33 εκ."), L("Ships flat, unused", "Αποστέλλεται επίπεδο, αχρησιμοποίητο"),
                L("Collectible, not for hot food", "Συλλεκτικό, όχι για ζεστό φαγητό")],
         images=[img("crops/box-2.jpg"), img("ig/reels_05_DbgZMHgoMKV_graffiti-pizzabox-bar_frame2.png")]),
    dict(id="tote-chef", category="accessories", artwork=["mascot"], isNew=False,
         title=L("Chef mascot tote", "Τσάντα με τη μασκότ"),
         colour=L("Natural canvas, navy print", "Φυσικός καμβάς, μπλε σκούρο τύπωμα"),
         desc=L("A canvas tote with the running chef on the front. Big enough for a box and two cans.",
                "Πάνινη τσάντα με τον σεφ που τρέχει μπροστά. Χωράει ένα κουτί και δύο κουτάκια."),
         sizes=one(22),
         specs=[L("Cotton canvas, 280 g/m²", "Βαμβακερός καμβάς, 280 g/m²"), L("38 × 42 cm, long handles", "38 × 42 εκ., μακριά χερούλια"),
                L("Screen-printed", "Μεταξοτυπία")],
         images=[img("crops/tote-1.jpg", "artwork"), img("crops/mascot.png", "artwork")]),
    dict(id="sticker-pack", category="accessories", artwork=["mascot", "slogan", "badge"], isNew=False,
         title=L("Sticker pack", "Πακέτο αυτοκόλλητα"),
         colour=L("4 vinyl stickers", "4 αυτοκόλλητα βινυλίου"),
         desc=L("Four vinyl stickers: the chef, the slogan, the pizzas and the pink badge.",
                "Τέσσερα αυτοκόλλητα βινυλίου: ο σεφ, το σύνθημα, οι πίτσες και το ροζ σήμα."),
         sizes=one(6),
         specs=[L("Waterproof vinyl", "Αδιάβροχο βινύλιο"), L("Up to 9 cm", "Έως 9 εκ."), L("4 designs", "4 σχέδια")],
         images=[img("crops/stickers-1.jpg", "artwork")]),
]
for p in products:
    p["maker"] = "Lost Slice"
    p["thumb"] = f"products/thumbs/{p['id']}.jpg"
    p["from"] = min(s["price"] for s in p["sizes"])
    p["currency"] = "EUR"
    p["sample"] = True
    p["_note"] = "Sample price, sizes and specs: replace with Lost Slice's real data."

# ---------- The Night: the shop shifts with the hour (signature feature) ----------
night = [
    dict(id="doors", start="20:00", end="23:00",
         title=L("Doors", "Ανοίγουμε"),
         line=L("The lightbox comes on and the first drinks go out in the logo cups.",
                "Ανάβει το φωτεινό κουτί και τα πρώτα ποτά φεύγουν στα ποτήρια με το λογότυπο."),
         photo="crops/sign.jpg", products=["logo-cups", "tee-never-lost"]),
    dict(id="decks", start="23:00", end="02:00",
         title=L("Decks on", "Στα decks"),
         line=L("Hip-hop on vinyl, the room fills and the crew is in the black tees.",
                "Hip-hop σε βινύλιο, ο χώρος γεμίζει και η ομάδα φοράει τα μαύρα μπλουζάκια."),
         photo="crops/dj.jpg", products=["tee-black-logo", "hoodie-badge"]),
    dict(id="pavement", start="02:00", end="04:00",
         title=L("Out on the pavement", "Έξω στο πεζοδρόμιο"),
         line=L("Veaki Street turns into the dance floor's overflow.",
                "Η Βεάκη γίνεται η συνέχεια της πίστας."),
         photo="crops/crowd.jpg", products=["logo-cups", "sticker-pack"]),
    dict(id="machine", start="04:00", end="07:00",
         title=L("The machine", "Το μηχάνημα"),
         line=L("The bar is closing, the machine is not. Pizza in a pink box, 24 hours a day.",
                "Το μπαρ κλείνει, το μηχάνημα όχι. Πίτσα σε ροζ κουτί, 24 ώρες το 24ωρο."),
         photo="crops/vending.jpg", products=["box-pink-chef", "box-checkered"]),
    dict(id="sunrise", start="07:00", end="12:00",
         title=L("Never really lost", "Never really lost"),
         line=L("The walk home in a hoodie, the slogan on the back.",
                "Η βόλτα για το σπίτι με φούτερ, με το σύνθημα στην πλάτη."),
         photo="crops/graffiti-bar.jpg", products=["hoodie-badge", "tee-never-lost"]),
    dict(id="daylight", start="12:00", end="20:00",
         title=L("Daylight, machine on", "Μέρα, το μηχάνημα ανοιχτό"),
         line=L("The bar sleeps. The 24/7H neon does not.",
                "Το μπαρ κοιμάται. Το νέον 24/7H όχι."),
         photo="crops/neon247.jpg", products=["tote-chef", "box-pink-chef"]),
]
night_doc = {
    "_note": "Scene times follow the bar's sample hours (bar 20:00 to 04:00). The machine being open 24/7 is real.",
    "sample": True,
    "timezone": "Europe/Athens",
    "machine": {"open247": True, "sample": False},
    "scenes": night,
}

# ---------- shop ----------
shop = {
    "name": "Lost Slice",
    "what": L("Bar and 24/7 Smart Pizza Station", "Μπαρ και 24/7 Smart Pizza Station"),
    "slogan": "We were never really lost",
    "address": {"street": L("Veaki 8", "Βεάκη 8"), "streetNoNumber": L("Veaki Street", "Οδός Βεάκη"),
                "district": L("Peristeri", "Περιστέρι"), "city": L("Athens", "Αθήνα")},
    "mapQuery": "Βεάκη 8, Περιστέρι",
    "lat": 38.0135, "lng": 23.6915, "coordsApprox": True,
    "hours": {
        "bar": [
            {"days": L("Tuesday to Thursday", "Τρίτη ως Πέμπτη"), "open": "20:00", "close": "02:00"},
            {"days": L("Friday and Saturday", "Παρασκευή και Σάββατο"), "open": "20:00", "close": "04:00"},
            {"days": L("Sunday and Monday", "Κυριακή και Δευτέρα"), "open": None, "close": None},
        ],
        "machine": L("Open 24/7", "Ανοιχτό 24/7"),
    },
    "email": "hello@lostslice.example",
    "instagram": "https://www.instagram.com/lost.slice/",
    "shipping": {
        "pickup": L("Free pick-up at the bar", "Δωρεάν παραλαβή από το μπαρ"),
        "greece": L("Shipping across Greece, €4, free over €50", "Αποστολή σε όλη την Ελλάδα, €4, δωρεάν πάνω από €50"),
        "days": L("2 to 4 working days", "2 με 4 εργάσιμες"),
    },
    "sample": {"hours.bar": True, "email": True, "shipping": True, "coords": True,
               "hours.machine": False, "address": False, "instagram": False},
    "_note": "Bar hours, email (.example), shipping terms and coordinates are sample. The address, the 24/7 machine and Instagram are real.",
}

# ---------- instagram strip (the bar's own posts, no third-party brands) ----------
instagram = [
    "ig/posts_01_Df1qxcnR8Cz.jpg", "ig/posts_08_DemWM9GoDs8.jpg", "ig/posts_09_DemWK6XoYg0.jpg",
    "ig/posts_02_Dfou1Uoxlky.jpg", "ig/posts_07_DezCbErIf0M.jpg", "ig/posts_15_Dai42KIxII4.jpg",
]

# ---------- write ----------
def dump(name, obj):
    with open(os.path.join(OUT, name), 'w', encoding='utf-8') as f:
        json.dump(obj, f, ensure_ascii=False, indent=1)
        f.write('\n')

make_panels()
for c in categories:
    c["count"] = sum(1 for p in products if p["category"] == c["id"])
dump('products.json', {"_note": "Sample prices, sizes and specs: replace with Lost Slice's real data. Artwork images are the brand's own artwork shown flat (no product photo exists).",
                       "categories": categories, "products": products})
dump('artwork.json', {"_note": "The brand's own artwork. No artist is named because none is credited on the account.", "artwork": artwork})
dump('night.json', night_doc)
dump('shop.json', shop)
dump('instagram.json', {"_note": "The bar's own posts only.", "posts": instagram})

# ---------- thumbnails ----------
if Image is not None:
    for p in products:
        src = os.path.join(A, p["images"][0]["src"])
        im = Image.open(src).convert('RGB')
        im.thumbnail((640, 640))
        im.save(os.path.join(A, p["thumb"]), quality=84)

# ---------- validate ----------
errors = []
ids = {p["id"] for p in products}
art_ids = {a["id"] for a in artwork}
cat_ids = {c["id"] for c in categories}
def exists(rel, where):
    if not os.path.exists(os.path.join(A, rel)):
        errors.append(f"{where}: missing assets/{rel}")
for p in products:
    for i in p["images"]: exists(i["src"], p["id"])
    exists(p["thumb"], p["id"] + " thumb")
    if p["category"] not in cat_ids: errors.append(f"{p['id']}: unknown category {p['category']}")
    for a in p["artwork"]:
        if a not in art_ids: errors.append(f"{p['id']}: unknown artwork {a}")
    for k in ("title", "desc", "colour"):
        if not (p[k].get("en") and p[k].get("el")): errors.append(f"{p['id']}: {k} missing a language")
for a in artwork:
    exists(a["image"], a["id"]); exists(a["imageOnDark"], a["id"])
for s in night:
    exists(s["photo"], "night " + s["id"])
    for pid in s["products"]:
        if pid not in ids: errors.append(f"night {s['id']}: unknown product {pid}")
for rel in instagram: exists(rel, "instagram")
# the night must cover all 24 hours with no gap
mins = lambda t: int(t[:2]) * 60 + int(t[3:])
cover = sorted((mins(s["start"]), mins(s["end"]) if mins(s["end"]) > mins(s["start"]) else mins(s["end"]) + 1440) for s in night)
if cover[0][0] + 1440 != (cover[-1][1] if cover[-1][1] > 1440 else cover[-1][1] + 1440) and cover[-1][1] % 1440 != cover[0][0]:
    errors.append("night: scenes do not close the 24-hour loop")
for a, b in zip(cover, cover[1:]):
    if a[1] != b[0]: errors.append(f"night: gap or overlap at {a[1]//60:02d}:{a[1]%60:02d}")

print(f"{len(products)} products, {len(categories)} categories, {len(artwork)} artwork, {len(night)} night scenes")
if errors:
    print("ERRORS:\n  " + "\n  ".join(errors)); sys.exit(1)
print("OK: every image path and cross-link resolves")
