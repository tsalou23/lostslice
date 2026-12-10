/* Lost Slice — base copy in Greek (primary) and English. Each version overrides keys in its own voice:
   Object.assign(LS_I18N.el, {...}); Object.assign(LS_I18N.en, {...}); */
window.LS_I18N = {
  el: {
    locale: 'el-GR',
    skip: 'Μετάβαση στο περιεχόμενο', menu: 'Μενού', menuOpen: 'Άνοιγμα μενού', menuClose: 'Κλείσιμο μενού', close: 'Κλείσιμο',
    home: 'Lost Slice, αρχική', mainNav: 'Κύριο μενού', mobileNav: 'Μενού κινητού', lang: 'Γλώσσα',
    bagAria: n => `Καλάθι, ${n} ${n === 1 ? 'προϊόν' : 'προϊόντα'}`, bag: 'Καλάθι',
    'nav.home': 'Αρχική', 'nav.shop': 'Κατάστημα', 'nav.night': 'Η Νύχτα', 'nav.bar': 'Το μπαρ',

    // home
    'hero.tag': 'Drop 01 · 8 κομμάτια',
    'hero.h1': 'Το merch του Lost Slice.',
    'hero.lead': 'Από το μπαρ στη Βεάκη, με το μηχάνημα πίτσας που δεν κλείνει ποτέ.',
    'hero.cta': 'Δες το drop', 'hero.find': 'Βρες το μπαρ',
    'newin.h': 'Καινούργια', 'newin.more': 'Όλο το drop',
    'cats.h': 'Ανά κατηγορία', 'cats.lede': 'Λίγα κομμάτια, όλα από το μπαρ.',
    'art.h': 'Τα σχέδια', 'art.lede': 'Τέσσερα σχέδια του Lost Slice ταξιδεύουν από την ταμπέλα στα ρούχα. Αυτά είναι.',
    'art.pieces': n => `${n} ${n === 1 ? 'κομμάτι' : 'κομμάτια'}`, 'art.shop': 'Δες τα κομμάτια',
    'night.h': 'Η Νύχτα', 'night.lede': 'Το μηχάνημα δεν κλείνει, οπότε ούτε το κατάστημα. Κάθε ώρα έχει τη δική της σκηνή.',
    'night.now': 'Τώρα', 'night.open': 'Όλη η νύχτα, ώρα με ώρα', 'night.for': 'Γι\' αυτή την ώρα',
    'visit.h': 'Το μπαρ', 'visit.lede': 'Στη Βεάκη, στο Περιστέρι. Το μπαρ ανοίγει το βράδυ, το μηχάνημα πίτσας δεν κλείνει ποτέ.',
    'visit.addr': 'Διεύθυνση', 'visit.bar': 'Ωράριο μπαρ', 'visit.machine': 'Μηχάνημα πίτσας', 'visit.write': 'Γράψε μας',
    'visit.dir': 'Άνοιγμα στους χάρτες', 'visit.map': 'Σχέδιο της Βεάκη με το μπαρ, όχι υπό κλίμακα', 'visit.closed': 'Κλειστό',
    'insta.h': 'Από το Instagram', 'insta.follow': 'Ακολούθησε το @lost.slice', 'insta.alt': n => `Ανάρτηση ${n} του @lost.slice`,
    'news.h': 'Μάθε πρώτος για το επόμενο drop', 'news.lede': 'Ένα email όταν βγαίνει κάτι καινούργιο ή όταν έχει πάρτι. Τίποτα άλλο.',
    'news.label': 'Email', 'news.ph': 'onoma@example.com', 'news.btn': 'Εγγραφή',
    'news.ok': 'Εδώ θα γραφόσουν στο πλήρες site. Σε αυτή την παρουσίαση δεν αποθηκεύεται τίποτα.',
    'news.err': 'Γράψε ένα πλήρες email, όπως onoma@example.com.',
    'foot.about': 'Το Lost Slice είναι μπαρ και 24/7 Smart Pizza Station στη Βεάκη, στο Περιστέρι. Εδώ είναι το merch του.',
    'foot.sample': 'Δοκιμαστική παρουσίαση: οι τιμές, το ωράριο του μπαρ, τα στοιχεία επικοινωνίας και τα μεταφορικά είναι ενδεικτικά.',
    'foot.ig': 'Instagram', 'foot.mail': 'Email', 'foot.shop': 'Κατάστημα',

    // cards
    chooseSize: 'Διάλεξε μέγεθος', pickSize: 'Επίλεξε μέγεθος πριν την προσθήκη.', pitchBack: 'Πίσω στο pitch', from: 'από', add: 'Προσθήκη', added: 'Προστέθηκε', newTag: 'Νέο', artTag: 'Σχέδιο', one: 'Ένα μέγεθος',

    // shop
    'shop.h': 'Το drop', 'shop.lede': 'Μπλουζάκια, φούτερ, ποτήρια, κουτιά πίτσας και μικρά πράγματα. Όλα από το μπαρ.',
    count: n => `${n} ${n === 1 ? 'κομμάτι' : 'κομμάτια'}`,
    filters: 'Φίλτρα', 'f.cat': 'Κατηγορία', 'f.art': 'Σχέδιο', 'f.price': 'Τιμή έως', 'f.size': 'Μέγεθος', 'f.one': 'Ένα μέγεθος',
    'f.clear': 'Καθαρισμός', 'f.show': n => `Εμφάνιση ${n}`, 'f.open': 'Φίλτρα',
    sort: 'Ταξινόμηση', 'sort.featured': 'Πρώτα τα νέα', 'sort.low': 'Τιμή, από χαμηλή', 'sort.high': 'Τιμή, από υψηλή', 'sort.az': 'Όνομα, Α ως Ω',
    showing: 'Φίλτρα', 'f.remove': l => `Αφαίρεση φίλτρου: ${l}`, 'f.under': n => `έως ${n}`,
    none: 'Τίποτα δεν ταιριάζει με αυτά τα φίλτρα.', 'none.b': 'Βγάλε ένα ή δύο και ξαναδοκίμασε.',

    // product
    'p.size': 'Μέγεθος', 'p.qty': 'Ποσότητα', 'p.add': 'Στο καλάθι', 'p.details': 'Λεπτομέρειες', 'p.colour': 'Χρώμα',
    'p.ship': 'Αποστολή', 'p.artwork': 'Το σχέδιο', 'p.more': name => `Κι άλλα με «${name}»`, 'p.moreShop': 'Κι άλλα από το drop',
    'p.notfound': 'Αυτό το κομμάτι δεν βρέθηκε.', 'p.photo': n => `Εικόνα ${n}`,
    'p.night': 'Στη Νύχτα', 'p.inc': 'Αύξηση ποσότητας', 'p.dec': 'Μείωση ποσότητας',
    'p.artNote': 'Σχέδιο, όχι φωτογραφία του προϊόντος',
    'p.altPhoto': t => `${t}, φωτογραφία από το μπαρ`, 'p.altArt': t => `${t}, το σχέδιο`,

    // the night
    'n.h': 'Η Νύχτα, ώρα με ώρα', 'n.lede': 'Το μπαρ ανοίγει το βράδυ, το μηχάνημα πίτσας δεν κλείνει ποτέ. Το κατάστημα ακολουθεί την ώρα: κάθε κομμάτι έχει τη δική του ώρα.',
    'n.dial': t => `Ρολόι 24 ωρών, τώρα ${t} στην Αθήνα`, 'n.now': 'Τώρα', 'n.items': 'Γι\' αυτή την ώρα', 'n.jump': 'Μετάβαση σε ώρα',
    'n.sample': 'Οι ώρες του μπαρ είναι ενδεικτικές. Το μηχάνημα 24/7 είναι αληθινό.',

    // cart
    'cart.h': 'Το καλάθι σου', 'cart.empty': 'Το καλάθι σου είναι άδειο.', 'cart.browse': 'Δες το drop',
    'cart.sub': 'Υποσύνολο', 'cart.shipnote': 'Δωρεάν παραλαβή από το μπαρ, ή αποστολή σε όλη την Ελλάδα. Τα μεταφορικά υπολογίζονται στο ταμείο.',
    'cart.checkout': 'Ταμείο: στο πλήρες site', 'cart.checkoutNote': 'Είναι δοκιμαστική παρουσίαση, δεν γίνεται χρέωση.',
    'cart.remove': 'Αφαίρεση', 'cart.qty': 'Ποσότητα', 'cart.added': t => `Το «${t}» μπήκε στο καλάθι.`,
    loadErr: 'Ο κατάλογος δεν φορτώθηκε. Ανανέωσε τη σελίδα ή γράψε μας στο hello@lostslice.example.',
  },
  en: {
    locale: 'en-GB',
    skip: 'Skip to content', menu: 'Menu', menuOpen: 'Open menu', menuClose: 'Close menu', close: 'Close',
    home: 'Lost Slice, home', mainNav: 'Main menu', mobileNav: 'Mobile menu', lang: 'Language',
    bagAria: n => `Bag, ${n} ${n === 1 ? 'item' : 'items'}`, bag: 'Bag',
    'nav.home': 'Home', 'nav.shop': 'Shop', 'nav.night': 'The Night', 'nav.bar': 'The bar',

    'hero.tag': 'Drop 01 · 8 pieces',
    'hero.h1': 'Lost Slice merch.',
    'hero.lead': 'From the bar on Veaki Street, with the pizza machine that never closes.',
    'hero.cta': 'Shop the drop', 'hero.find': 'Find the bar',
    'newin.h': 'New in', 'newin.more': 'The whole drop',
    'cats.h': 'By category', 'cats.lede': 'A few pieces, all from the bar.',
    'art.h': 'The artwork', 'art.lede': 'Four Lost Slice drawings travel from the sign to the clothes. Here they are.',
    'art.pieces': n => `${n} ${n === 1 ? 'piece' : 'pieces'}`, 'art.shop': 'See the pieces',
    'night.h': 'The Night', 'night.lede': 'The machine never closes, so neither does the shop. Every hour has its own scene.',
    'night.now': 'Now', 'night.open': 'The whole night, hour by hour', 'night.for': 'For this hour',
    'visit.h': 'The bar', 'visit.lede': 'On Veaki Street, Peristeri. The bar opens at night; the pizza machine never closes.',
    'visit.addr': 'Address', 'visit.bar': 'Bar hours', 'visit.machine': 'Pizza machine', 'visit.write': 'Write to us',
    'visit.dir': 'Open in maps', 'visit.map': 'Sketch of Veaki Street with the bar, not to scale', 'visit.closed': 'Closed',
    'insta.h': 'From Instagram', 'insta.follow': 'Follow @lost.slice', 'insta.alt': n => `@lost.slice post ${n}`,
    'news.h': 'Hear about the next drop first', 'news.lede': 'One email when something new is out or there is a party. Nothing else.',
    'news.label': 'Email', 'news.ph': 'name@example.com', 'news.btn': 'Sign up',
    'news.ok': 'This is where you would sign up on the full site. Nothing is stored in this preview.',
    'news.err': 'Enter a full email address, like name@example.com.',
    'foot.about': 'Lost Slice is a bar and 24/7 Smart Pizza Station on Veaki Street, Peristeri. This is its merch.',
    'foot.sample': 'Pitch preview: prices, bar hours, contact details and shipping are sample data.',
    'foot.ig': 'Instagram', 'foot.mail': 'Email', 'foot.shop': 'Shop',

    chooseSize: 'Choose size', pickSize: 'Select a size before adding to your bag.', pitchBack: 'Back to pitch', from: 'from', add: 'Add', added: 'Added', newTag: 'New', artTag: 'Artwork', one: 'One size',

    'shop.h': 'The drop', 'shop.lede': 'Tees, hoodies, cups, pizza boxes and small things. All from the bar.',
    count: n => `${n} ${n === 1 ? 'piece' : 'pieces'}`,
    filters: 'Filters', 'f.cat': 'Category', 'f.art': 'Artwork', 'f.price': 'Price up to', 'f.size': 'Size', 'f.one': 'One size',
    'f.clear': 'Clear', 'f.show': n => `Show ${n}`, 'f.open': 'Filters',
    sort: 'Sort by', 'sort.featured': 'New first', 'sort.low': 'Price, low to high', 'sort.high': 'Price, high to low', 'sort.az': 'Name, A to Z',
    showing: 'Filters', 'f.remove': l => `Remove filter: ${l}`, 'f.under': n => `up to ${n}`,
    none: 'Nothing matches these filters.', 'none.b': 'Take one or two off and try again.',

    'p.size': 'Size', 'p.qty': 'Quantity', 'p.add': 'Add to bag', 'p.details': 'Details', 'p.colour': 'Colour',
    'p.ship': 'Shipping', 'p.artwork': 'The artwork', 'p.more': name => `More with “${name}”`, 'p.moreShop': 'More from the drop',
    'p.notfound': 'We could not find that piece.', 'p.photo': n => `Image ${n}`,
    'p.night': 'In The Night', 'p.inc': 'Increase quantity', 'p.dec': 'Decrease quantity',
    'p.artNote': 'Artwork, not a photo of the product',
    'p.altPhoto': t => `${t}, photographed at the bar`, 'p.altArt': t => `${t}, the artwork`,

    'n.h': 'The Night, hour by hour', 'n.lede': 'The bar opens at night, the pizza machine never closes. The shop follows the clock: every piece has its hour.',
    'n.dial': t => `24-hour clock, ${t} in Athens now`, 'n.now': 'Now', 'n.items': 'For this hour', 'n.jump': 'Jump to an hour',
    'n.sample': 'Bar times are sample data. The 24/7 machine is real.',

    'cart.h': 'Your bag', 'cart.empty': 'Your bag is empty.', 'cart.browse': 'Shop the drop',
    'cart.sub': 'Subtotal', 'cart.shipnote': 'Free pick-up at the bar, or shipping across Greece. Shipping is worked out at checkout.',
    'cart.checkout': 'Checkout: on the full site', 'cart.checkoutNote': 'This is a pitch preview, so nothing is charged.',
    'cart.remove': 'Remove', 'cart.qty': 'Quantity', 'cart.added': t => `${t} is in your bag.`,
    loadErr: 'The catalogue did not load. Refresh the page, or write to us at hello@lostslice.example.',
  },
};
