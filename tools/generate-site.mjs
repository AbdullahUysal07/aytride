import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defaultBlogPosts } from "../server/blog-posts.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const catalog = JSON.parse(fs.readFileSync(path.join(root, "data/public-catalog.json"), "utf8"));
const buildStamp = "20261214-return-v1";
const buildDate = new Date().toISOString().slice(0, 10);

const languages = {
  en: {
    homePath: "/",
    label: "EN",
    locale: "en_GB",
    navBook: "Book",
    navRoutes: "Routes",
    navBlog: "Blog",
    navWhatsapp: "WhatsApp",
    eyebrow: "Antalya Airport private transfer",
    h1: "Antalya Airport Private Transfer — Fixed Price, 24/7",
    lead: "Private transfers from Antalya Airport (AYT) to Lara, Belek, Side, Kemer, Alanya and Antalya hotels. Flight tracking, private vehicles and pay-on-arrival options.",
    trust: ["Fixed price", "Flight tracking", "Private vehicle", "24/7 WhatsApp", "Pay on arrival"],
    priceStep: "Step 1",
    bookStep: "Step 2",
    getPrice: "Get price",
    transferRequest: "Transfer request",
    oneWay: "One way",
    returnTrip: "Return",
    pickup: "Pickup",
    destination: "Destination",
    date: "Pickup date",
    time: "Pickup time",
    passengers: "Passengers",
    suitcases: "Suitcases",
    childSeats: "Child seats",
    seePrice: "See fixed price",
    vehicle: "Vehicle",
    flight: "Flight number",
    hotel: "Hotel or address",
    name: "Name",
    phone: "WhatsApp number",
    email: "Email optional",
    notes: "Notes",
    affiliate: "Partner code (optional)",
    affiliatePlaceholder: "Enter partner code",
    confirm: "Confirm booking",
    copy: "Copy details",
    returnUpsell: "Add return trip and save on the second ride",
    noPayment: "No online payment now. Your driver and exact pickup point are confirmed before the booking is final.",
    routesEyebrow: "Popular airport routes",
    routesTitle: "Fixed private transfer prices from Antalya Airport.",
    routesCopy: "Compare Standard Sedan and VIP Van prices for the routes visitors search before landing in Antalya.",
    articlesTitle: "Guides that answer booking questions before guests arrive.",
    viewBlog: "View blog",
    faqTitle: "Questions Antalya visitors ask before choosing a transfer.",
    footer: "Private Antalya transfers by WhatsApp. Pay on arrival after your ride.",
    routeGuide: "Route guide",
    selectRoute: "Select route",
    perVehicle: "Fixed total price per vehicle",
    paymentTitle: "Pay on arrival",
    confirmationTitle: "Booking request received",
    confirmationLead: "Your request was saved and WhatsApp was opened with the booking details. AYT Ride confirms the exact meeting point and final status before pickup.",
    confirmationRoute: "Route",
    confirmationVehicle: "Vehicle",
    confirmationPrice: "Price",
    homeTitle: "AYT Transfer: Antalya Airport Private Transfer from €27 | AYT Ride",
    homeDescription: "Book fixed-price private Antalya Airport transfers to Lara, Belek, Side, Kemer, Alanya and Antalya hotels. WhatsApp confirmation and pay on arrival."
  },
  de: {
    homePath: "/de/",
    label: "DE",
    locale: "de_DE",
    navBook: "Buchen",
    navRoutes: "Routen",
    navBlog: "Blog",
    navWhatsapp: "WhatsApp",
    eyebrow: "Privater Antalya Flughafentransfer",
    h1: "Antalya Flughafentransfer — Festpreis, 24/7",
    lead: "Private Transfers vom Flughafen Antalya (AYT) nach Lara, Belek, Side, Kemer, Alanya und zu Hotels in Antalya. Flugverfolgung, private Fahrzeuge und Zahlung bei Ankunft.",
    trust: ["Festpreis", "Flugverfolgung", "Privates Fahrzeug", "24/7 WhatsApp", "Zahlung bei Ankunft"],
    priceStep: "Schritt 1",
    bookStep: "Schritt 2",
    getPrice: "Preis ansehen",
    transferRequest: "Transferanfrage",
    oneWay: "Einfach",
    returnTrip: "Hin & zurück",
    pickup: "Abholung",
    destination: "Ziel",
    date: "Abholdatum",
    time: "Abholzeit",
    passengers: "Personen",
    suitcases: "Koffer",
    childSeats: "Kindersitze",
    seePrice: "Festpreis anzeigen",
    vehicle: "Fahrzeug",
    flight: "Flugnummer",
    hotel: "Hotel oder Adresse",
    name: "Name",
    phone: "WhatsApp Nummer",
    email: "E-Mail optional",
    notes: "Notizen",
    affiliate: "Partnercode (optional)",
    affiliatePlaceholder: "Partnercode eingeben",
    confirm: "Buchung bestätigen",
    copy: "Details kopieren",
    returnUpsell: "Rückfahrt hinzufügen und bei der zweiten Fahrt sparen",
    noPayment: "Keine Online-Zahlung. Fahrer und Treffpunkt werden vor der finalen Buchung bestätigt.",
    routesEyebrow: "Beliebte Flughafenrouten",
    routesTitle: "Feste Transferpreise ab Flughafen Antalya.",
    routesCopy: "Vergleichen Sie Sedan- und VIP-Van-Preise für die wichtigsten Antalya-Routen.",
    articlesTitle: "Hilfreiche Antalya Transfer-Ratgeber.",
    viewBlog: "Blog ansehen",
    faqTitle: "Fragen vor der Antalya Transferbuchung.",
    footer: "Private Antalya Transfers per WhatsApp. Zahlung bei Ankunft nach der Fahrt.",
    routeGuide: "Routeninfos",
    selectRoute: "Route wählen",
    perVehicle: "Fester Gesamtpreis pro Fahrzeug",
    paymentTitle: "Zahlung bei Ankunft",
    confirmationTitle: "Buchungsanfrage erhalten",
    confirmationLead: "Ihre Anfrage wurde gespeichert und WhatsApp mit den Buchungsdetails geöffnet. AYT Ride bestätigt Treffpunkt und finalen Status vor der Abholung.",
    confirmationRoute: "Route",
    confirmationVehicle: "Fahrzeug",
    confirmationPrice: "Preis",
    homeTitle: "Transfer Flughafen Antalya: Privat & Festpreis ab 27 € | AYT Ride",
    homeDescription: "Privattransfer vom Flughafen Antalya nach Lara, Belek, Side, Kemer und Alanya zum Festpreis pro Fahrzeug. Barzahlung in Euro beim Fahrer, kostenlose Stornierung bis 24 Stunden vorher."
  },
  pl: {
    homePath: "/pl/",
    label: "PL",
    locale: "pl_PL",
    navBook: "Rezerwuj",
    navRoutes: "Trasy",
    navBlog: "Blog",
    navWhatsapp: "WhatsApp",
    eyebrow: "Prywatny transfer z lotniska Antalya",
    h1: "Transfer z lotniska Antalya — stała cena, 24/7",
    lead: "Prywatne transfery z lotniska Antalya (AYT) do Lara, Belek, Side, Kemer, Alanya i hoteli w Antalyi. Monitoring lotu, prywatne pojazdy i płatność po przyjeździe.",
    trust: ["Stała cena", "Monitoring lotu", "Prywatny pojazd", "WhatsApp 24/7", "Płatność po przyjeździe"],
    priceStep: "Krok 1",
    bookStep: "Krok 2",
    getPrice: "Sprawdź cenę",
    transferRequest: "Zapytanie o transfer",
    oneWay: "W jedną stronę",
    returnTrip: "Powrót",
    pickup: "Odbiór",
    destination: "Cel",
    date: "Data odbioru",
    time: "Godzina odbioru",
    passengers: "Pasażerowie",
    suitcases: "Walizki",
    childSeats: "Foteliki",
    seePrice: "Pokaż stałą cenę",
    vehicle: "Pojazd",
    flight: "Numer lotu",
    hotel: "Hotel lub adres",
    name: "Imię",
    phone: "Numer WhatsApp",
    email: "E-mail opcjonalnie",
    notes: "Notatki",
    affiliate: "Kod partnera (opcjonalnie)",
    affiliatePlaceholder: "Wpisz kod partnera",
    confirm: "Potwierdź rezerwację",
    copy: "Kopiuj szczegóły",
    returnUpsell: "Dodaj powrót i oszczędź na drugim przejeździe",
    noPayment: "Brak płatności online. Kierowca i miejsce spotkania są potwierdzane przed finalną rezerwacją.",
    routesEyebrow: "Popularne trasy",
    routesTitle: "Stałe ceny transferów z lotniska Antalya.",
    routesCopy: "Porównaj ceny Sedan i VIP Van dla najczęściej wybieranych tras.",
    articlesTitle: "Poradniki, które pomagają przed przylotem.",
    viewBlog: "Zobacz blog",
    faqTitle: "Pytania przed wyborem transferu w Antalyi.",
    footer: "Prywatne transfery w Antalyi przez WhatsApp. Płatność po przyjeździe.",
    routeGuide: "Opis trasy",
    selectRoute: "Wybierz trasę",
    perVehicle: "Stała cena za cały pojazd",
    paymentTitle: "Płatność po przyjeździe",
    confirmationTitle: "Zapytanie otrzymane",
    confirmationLead: "Zapytanie zapisano i otwarto WhatsApp ze szczegółami. AYT Ride potwierdza miejsce spotkania i status przed odbiorem.",
    confirmationRoute: "Trasa",
    confirmationVehicle: "Pojazd",
    confirmationPrice: "Cena",
    homeTitle: "Transfer z lotniska Antalya od 27 € – prywatny, stała cena | AYT Ride",
    homeDescription: "Prywatny transfer z lotniska Antalya do Lara, Belek, Side, Kemer, Alanya i hoteli. Stała cena, WhatsApp i płatność po przyjeździe."
  },
  ru: {
    homePath: "/ru/",
    label: "RU",
    locale: "ru_RU",
    navBook: "Бронь",
    navRoutes: "Маршруты",
    navBlog: "Блог",
    navWhatsapp: "WhatsApp",
    eyebrow: "Частный трансфер из аэропорта Анталья",
    h1: "Трансфер из аэропорта Анталья — фиксированная цена, 24/7",
    lead: "Частные трансферы из аэропорта Анталья (AYT) в Лару, Белек, Сиде, Кемер, Аланью и отели Антальи. Отслеживание рейса, частные автомобили и оплата после поездки.",
    trust: ["Фиксированная цена", "Отслеживание рейса", "Частный автомобиль", "WhatsApp 24/7", "Оплата после поездки"],
    priceStep: "Шаг 1",
    bookStep: "Шаг 2",
    getPrice: "Узнать цену",
    transferRequest: "Заявка на трансфер",
    oneWay: "В одну сторону",
    returnTrip: "Обратно",
    pickup: "Откуда",
    destination: "Куда",
    date: "Дата встречи",
    time: "Время",
    passengers: "Пассажиры",
    suitcases: "Чемоданы",
    childSeats: "Детские кресла",
    seePrice: "Показать цену",
    vehicle: "Автомобиль",
    flight: "Номер рейса",
    hotel: "Отель или адрес",
    name: "Имя",
    phone: "WhatsApp номер",
    email: "E-mail опционально",
    notes: "Примечания",
    affiliate: "Код партнера (необязательно)",
    affiliatePlaceholder: "Введите код партнера",
    confirm: "Подтвердить заявку",
    copy: "Копировать детали",
    returnUpsell: "Добавить обратный трансфер и сэкономить",
    noPayment: "Онлайн-оплаты нет. Водитель и точка встречи подтверждаются до финальной брони.",
    routesEyebrow: "Популярные маршруты",
    routesTitle: "Фиксированные цены из аэропорта Анталья.",
    routesCopy: "Сравните цены Sedan и VIP Van для популярных маршрутов.",
    articlesTitle: "Гиды по трансферам перед прилетом.",
    viewBlog: "Смотреть блог",
    faqTitle: "Вопросы перед выбором трансфера.",
    footer: "Частные трансферы в Анталье через WhatsApp. Оплата наличными в евро после поездки.",
    routeGuide: "Описание маршрута",
    selectRoute: "Выбрать маршрут",
    perVehicle: "Фиксированная цена за автомобиль",
    paymentTitle: "Оплата после поездки",
    confirmationTitle: "Заявка получена",
    confirmationLead: "Заявка сохранена, WhatsApp открыт с деталями. AYT Ride подтверждает место встречи и финальный статус до поездки.",
    confirmationRoute: "Маршрут",
    confirmationVehicle: "Автомобиль",
    confirmationPrice: "Цена",
    homeTitle: "Трансфер из аэропорта Анталии от 27 € – индивидуальный | AYT Ride",
    homeDescription: "Частный трансфер из аэропорта Анталья в Лару, Белек, Сиде, Кемер, Аланью и отели. Фиксированная цена, подтверждение в WhatsApp, оплата наличными в евро водителю."
  },
  nl: {
    homePath: "/nl/",
    label: "NL",
    locale: "nl_NL",
    navBook: "Boeken",
    navRoutes: "Routes",
    navBlog: "Blog",
    navWhatsapp: "WhatsApp",
    eyebrow: "Prive transfer vanaf Antalya Airport",
    h1: "Antalya luchthaven transfer — vaste prijs, 24/7",
    lead: "Prive transfers vanaf Antalya Airport (AYT) naar Lara, Belek, Side, Kemer, Alanya en hotels in Antalya. Vluchttracking, prive voertuigen en betalen bij aankomst.",
    trust: ["Vaste prijs", "Vluchttracking", "Prive voertuig", "24/7 WhatsApp", "Betalen bij aankomst"],
    priceStep: "Stap 1",
    bookStep: "Stap 2",
    getPrice: "Bekijk prijs",
    transferRequest: "Transferaanvraag",
    oneWay: "Enkele reis",
    returnTrip: "Retour",
    pickup: "Ophaalpunt",
    destination: "Bestemming",
    date: "Ophaaldatum",
    time: "Ophaaltijd",
    passengers: "Passagiers",
    suitcases: "Koffers",
    childSeats: "Kinderzitjes",
    seePrice: "Toon vaste prijs",
    vehicle: "Voertuig",
    flight: "Vluchtnummer",
    hotel: "Hotel of adres",
    name: "Naam",
    phone: "WhatsApp nummer",
    email: "E-mail optioneel",
    notes: "Notities",
    affiliate: "Partnercode (optioneel)",
    affiliatePlaceholder: "Voer partnercode in",
    confirm: "Boeking bevestigen",
    copy: "Details kopieren",
    returnUpsell: "Voeg retour toe en bespaar op de tweede rit",
    noPayment: "Geen online betaling. Chauffeur en ontmoetingspunt worden voor de definitieve boeking bevestigd.",
    routesEyebrow: "Populaire routes",
    routesTitle: "Vaste transferprijzen vanaf Antalya Airport.",
    routesCopy: "Vergelijk Sedan- en VIP Van-prijzen voor populaire routes.",
    articlesTitle: "Gidsen voor aankomst in Antalya.",
    viewBlog: "Bekijk blog",
    faqTitle: "Vragen voordat bezoekers een transfer kiezen.",
    footer: "Prive Antalya transfers via WhatsApp. Betalen na de rit.",
    routeGuide: "Routegids",
    selectRoute: "Selecteer route",
    perVehicle: "Vaste totaalprijs per voertuig",
    paymentTitle: "Betalen bij aankomst",
    confirmationTitle: "Boekingsaanvraag ontvangen",
    confirmationLead: "Uw aanvraag is opgeslagen en WhatsApp is geopend met de details. AYT Ride bevestigt het ontmoetingspunt en de status voor vertrek.",
    confirmationRoute: "Route",
    confirmationVehicle: "Voertuig",
    confirmationPrice: "Prijs",
    homeTitle: "Antalya Airport transfer vanaf €27 – privé, vaste prijs | AYT Ride",
    homeDescription: "Prive transfer vanaf Antalya Airport naar Lara, Belek, Side, Kemer, Alanya en hotels. Vaste prijs, WhatsApp en betalen bij aankomst."
  }
};

const routeLanguages = Object.keys(languages);
const commercialRoutes = catalog.routes.filter((route) => route.slugs?.en);
const visibleRoutes = catalog.routes.filter((route) => route.available && !route.quoteOnly);

// ---- Hotel transfer pages -------------------------------------------------
const hotels = JSON.parse(fs.readFileSync(path.join(root, "data/hotels.json"), "utf8"))
  .filter((hotel) => catalog.routes.some((route) => route.id === hotel.route && route.available && route.prices?.["standard-sedan"]));
const hotelLanguages = ["en", "de", "pl", "ru", "nl"];

const hotelCopy = {
  en: {
    hubPath: "/antalya-hotel-transfers/",
    path: (slug) => `/antalya-airport-to-${slug}-transfer/`,
    hubTitle: "Antalya Airport Hotel Transfers | Fixed Prices by Hotel | AYT Ride",
    hubDescription: "Find your hotel and see the fixed private transfer price from Antalya Airport (AYT) to Lara, Belek, Kemer, Side and Alanya resorts.",
    hubH1: "Antalya Airport hotel transfers — Find your hotel",
    hubIntro: "Choose your hotel to see the private transfer price, typical journey time and booking form. Prices are per vehicle, not per person.",
    title: (h, r) => `Antalya Airport to ${h.name} Transfer | From €${r.prices["standard-sedan"]} | AYT Ride`,
    description: (h, r) => `Private transfer from Antalya Airport (AYT) to ${h.name} in ${h.area}: about ${r.distanceKm} km, ~${r.durationMin} min. Sedan from €${r.prices["standard-sedan"]}, VIP van from €${r.prices["vip-van"]} per vehicle. Pay on arrival.`,
    h1: (h) => `Antalya Airport to ${h.name} Transfer — Private, Fixed Price`,
    intro: (h, r) => `Book a private transfer from Antalya Airport (AYT) directly to ${h.name} in ${h.area}. The drive is about ${r.distanceKm} km and usually takes around ${r.durationMin} minutes, depending on traffic. The price is fixed for the whole vehicle and you pay after the ride.`,
    factsH: "Transfer at a glance",
    distance: "Distance", time: "Typical time", sedan: "Standard Sedan (up to 3)", vip: "VIP Van (up to 6)",
    meetH: "How the pickup at Antalya Airport works",
    meet: (h) => `Send your flight number with the booking. The driver follows your arrival time, meets you at the arrivals exit and drives you straight to ${h.name}. The exact meeting point is confirmed on WhatsApp before your trip.`,
    returnH: "Return transfer from the hotel to the airport",
    returnP: (h) => `You can add the return trip from ${h.name} to Antalya Airport in the same booking. We confirm the hotel pickup time with you based on your flight time.`,
    faqH: "Questions about this hotel transfer",
    faq: (h, r) => [
      [`How long is the transfer from Antalya Airport to ${h.name}?`, `Usually around ${r.durationMin} minutes for about ${r.distanceKm} km. Night arrivals are often faster; summer afternoons can be slower.`],
      [`How much is a private transfer to ${h.name}?`, `The Standard Sedan is €${r.prices["standard-sedan"]} and the VIP Van is €${r.prices["vip-van"]} for the whole vehicle, one way.`],
      ["Do I pay in advance?", "No. You pay the driver in cash, in euros, after the ride. No online payment or card details are needed."],
      ["What if my flight is delayed?", "Add your flight number. The pickup is planned around the real arrival time, so a delay does not mean a missed transfer."],
      ["Can I get a child seat?", "Yes. Add the number of child seats in the booking form."],
      ["Can I cancel for free?", "Yes, up to 24 hours before your pickup time."]
    ],
    nearbyH: (h) => `Other hotels in ${h.area}`,
    routeLink: (r) => `All transfers to ${r.destination}`,
    hubLink: "Find another hotel",
    disclaimer: (h) => `AYT Ride is an independent private transfer service and is not affiliated with ${h.name}.`,
    routeBlockH: "Popular hotels on this route",
    book: "Check price & book",
    perVehicle: "per vehicle"
  },
  de: {
    hubPath: "/de/hotel-transfer-antalya/",
    path: (slug) => `/de/flughafen-antalya-${slug}-transfer/`,
    hubTitle: "Hoteltransfer Flughafen Antalya | Festpreise nach Hotel | AYT Ride",
    hubDescription: "Finden Sie Ihr Hotel und sehen Sie den Festpreis für den privaten Transfer vom Flughafen Antalya (AYT) nach Lara, Belek, Kemer, Side und Alanya.",
    hubH1: "Hoteltransfer ab Flughafen Antalya — Hotel finden",
    hubIntro: "Wählen Sie Ihr Hotel, um Preis, Fahrzeit und Buchungsformular zu sehen. Die Preise gelten pro Fahrzeug, nicht pro Person.",
    title: (h, r) => `Flughafen Antalya – ${h.name} Transfer | ab ${r.prices["standard-sedan"]} € | AYT Ride`,
    description: (h, r) => `Privater Transfer vom Flughafen Antalya (AYT) zum ${h.name} in ${h.area}: ca. ${r.distanceKm} km, ~${r.durationMin} Min. Sedan ab ${r.prices["standard-sedan"]} €, VIP Van ab ${r.prices["vip-van"]} € pro Fahrzeug. Zahlung nach der Fahrt.`,
    h1: (h) => `Transfer Flughafen Antalya – ${h.name} — Privat zum Festpreis`,
    intro: (h, r) => `Buchen Sie einen privaten Transfer vom Flughafen Antalya (AYT) direkt zum ${h.name} in ${h.area}. Die Strecke ist etwa ${r.distanceKm} km lang und dauert meist rund ${r.durationMin} Minuten. Der Preis gilt für das ganze Fahrzeug, bezahlt wird nach der Fahrt.`,
    factsH: "Transfer auf einen Blick",
    distance: "Entfernung", time: "Übliche Fahrzeit", sedan: "Standard Sedan (bis 3)", vip: "VIP Van (bis 6)",
    meetH: "So läuft die Abholung am Flughafen",
    meet: (h) => `Geben Sie bei der Buchung Ihre Flugnummer an. Der Fahrer richtet sich nach Ihrer Ankunftszeit, trifft Sie am Ausgang der Ankunftshalle und fährt Sie direkt zum ${h.name}. Den genauen Treffpunkt bestätigen wir per WhatsApp.`,
    returnH: "Rücktransfer vom Hotel zum Flughafen",
    returnP: (h) => `Den Rücktransfer vom ${h.name} zum Flughafen Antalya können Sie in derselben Buchung hinzufügen. Die genaue Abholzeit stimmen wir mit Ihnen ab.`,
    faqH: "Fragen zu diesem Hoteltransfer",
    faq: (h, r) => [
      [`Wie lange dauert der Transfer vom Flughafen Antalya zum ${h.name}?`, `Meist etwa ${r.durationMin} Minuten für rund ${r.distanceKm} km, je nach Verkehr.`],
      [`Was kostet der Privattransfer zum ${h.name}?`, `Standard Sedan ${r.prices["standard-sedan"]} €, VIP Van ${r.prices["vip-van"]} € – pro Fahrzeug, einfache Fahrt.`],
      ["Muss ich im Voraus bezahlen?", "Nein. Sie zahlen nach der Fahrt bar in Euro beim Fahrer. Keine Online-Zahlung und keine Kartendaten nötig."],
      ["Was passiert bei Flugverspätung?", "Mit Ihrer Flugnummer wird die Abholung an die tatsächliche Ankunftszeit angepasst."],
      ["Gibt es Kindersitze?", "Ja. Geben Sie die Anzahl der Kindersitze im Buchungsformular an."],
      ["Kann ich kostenlos stornieren?", "Ja, bis 24 Stunden vor der Abholzeit."]
    ],
    nearbyH: (h) => `Weitere Hotels in ${h.area}`,
    routeLink: (r) => `Alle Transfers nach ${r.destination}`,
    hubLink: "Anderes Hotel finden",
    disclaimer: (h) => `AYT Ride ist ein unabhängiger privater Transferdienst und steht in keiner Verbindung zum ${h.name}.`,
    routeBlockH: "Beliebte Hotels auf dieser Strecke",
    book: "Preis prüfen & buchen",
    perVehicle: "pro Fahrzeug"
  },
  pl: {
    hubPath: "/pl/transfery-do-hoteli-antalya/",
    path: (slug) => `/pl/transfer-lotnisko-antalya-${slug}/`,
    hubTitle: "Transfer z lotniska Antalya do hotelu | Ceny według hotelu | AYT Ride",
    hubDescription: "Znajdź swój hotel i sprawdź stałą cenę prywatnego transferu z lotniska Antalya (AYT) do Lary, Beleku, Kemeru, Side i Alanyi.",
    hubH1: "Transfer z lotniska Antalya do hotelu — znajdź swój hotel",
    hubIntro: "Wybierz hotel, aby zobaczyć cenę, czas przejazdu i formularz rezerwacji. Ceny dotyczą całego pojazdu, a nie osoby.",
    title: (h, r) => `Transfer lotnisko Antalya – ${h.name} | od ${r.prices["standard-sedan"]} € | AYT Ride`,
    description: (h, r) => `Prywatny transfer z lotniska Antalya (AYT) do hotelu ${h.name} (${h.area}): ok. ${r.distanceKm} km, ~${r.durationMin} min. Sedan od ${r.prices["standard-sedan"]} €, VIP Van od ${r.prices["vip-van"]} € za pojazd. Płatność po przejeździe.`,
    h1: (h) => `Transfer z lotniska Antalya do hotelu ${h.name} — prywatnie, stała cena`,
    intro: (h, r) => `Zarezerwuj prywatny transfer z lotniska Antalya (AYT) bezpośrednio do hotelu ${h.name} (${h.area}). Trasa ma około ${r.distanceKm} km i zwykle trwa około ${r.durationMin} minut, zależnie od ruchu. Cena jest stała za cały pojazd, a płacisz po przejeździe.`,
    factsH: "Transfer w skrócie",
    distance: "Odległość", time: "Typowy czas", sedan: "Standard Sedan (do 3 osób)", vip: "VIP Van (do 6 osób)",
    meetH: "Jak wygląda odbiór na lotnisku",
    meet: (h) => `Podaj numer lotu przy rezerwacji. Kierowca dostosowuje się do faktycznej godziny przylotu, czeka przy wyjściu z hali przylotów i zawozi Cię prosto do hotelu ${h.name}. Dokładne miejsce spotkania potwierdzamy przez WhatsApp.`,
    returnH: "Transfer powrotny z hotelu na lotnisko",
    returnP: (h) => `Transfer powrotny z hotelu ${h.name} na lotnisko Antalya możesz dodać w tej samej rezerwacji. Godzinę odbioru z hotelu ustalimy z Tobą na podstawie godziny lotu.`,
    faqH: "Pytania o transfer do tego hotelu",
    faq: (h, r) => [
      [`Ile trwa transfer z lotniska Antalya do hotelu ${h.name}?`, `Zwykle około ${r.durationMin} minut na trasie około ${r.distanceKm} km, zależnie od ruchu.`],
      [`Ile kosztuje prywatny transfer do hotelu ${h.name}?`, `Standard Sedan kosztuje ${r.prices["standard-sedan"]} €, a VIP Van ${r.prices["vip-van"]} € za cały pojazd w jedną stronę.`],
      ["Czy trzeba płacić z góry?", "Nie. Płacisz kierowcy gotówką w euro po przejeździe. Bez płatności online i danych karty."],
      ["Co jeśli lot się opóźni?", "Dzięki numerowi lotu odbiór jest planowany według faktycznej godziny przylotu."],
      ["Czy jest fotelik dziecięcy?", "Tak. Podaj liczbę fotelików w formularzu rezerwacji."],
      ["Czy mogę anulować bezpłatnie?", "Tak, do 24 godzin przed godziną odbioru."]
    ],
    nearbyH: (h) => `Inne hotele: ${h.area}`,
    routeLink: (r) => `Wszystkie transfery: ${r.destination}`,
    hubLink: "Znajdź inny hotel",
    disclaimer: (h) => `AYT Ride jest niezależnym serwisem prywatnych transferów i nie jest powiązany z hotelem ${h.name}.`,
    routeBlockH: "Popularne hotele na tej trasie",
    book: "Sprawdź cenę i zarezerwuj",
    perVehicle: "za pojazd"
  },
  nl: {
    hubPath: "/nl/hoteltransfer-antalya/",
    path: (slug) => `/nl/antalya-airport-${slug}-transfer/`,
    hubTitle: "Hoteltransfer Antalya Airport | Vaste prijzen per hotel | AYT Ride",
    hubDescription: "Vind uw hotel en bekijk de vaste prijs voor een privétransfer van Antalya Airport (AYT) naar Lara, Belek, Kemer, Side en Alanya.",
    hubH1: "Hoteltransfer vanaf Antalya Airport — vind uw hotel",
    hubIntro: "Kies uw hotel om prijs, reistijd en boekingsformulier te zien. Prijzen gelden per voertuig, niet per persoon.",
    title: (h, r) => `Antalya Airport naar ${h.name} transfer | vanaf €${r.prices["standard-sedan"]} | AYT Ride`,
    description: (h, r) => `Privétransfer van Antalya Airport (AYT) naar ${h.name} in ${h.area}: ca. ${r.distanceKm} km, ~${r.durationMin} min. Sedan vanaf €${r.prices["standard-sedan"]}, VIP Van vanaf €${r.prices["vip-van"]} per voertuig. Betalen na de rit.`,
    h1: (h) => `Transfer Antalya Airport naar ${h.name} — privé, vaste prijs`,
    intro: (h, r) => `Boek een privétransfer van Antalya Airport (AYT) rechtstreeks naar ${h.name} in ${h.area}. De rit is ongeveer ${r.distanceKm} km en duurt meestal zo'n ${r.durationMin} minuten, afhankelijk van het verkeer. De prijs geldt voor het hele voertuig en u betaalt na de rit.`,
    factsH: "Transfer in het kort",
    distance: "Afstand", time: "Gebruikelijke reistijd", sedan: "Standard Sedan (tot 3)", vip: "VIP Van (tot 6)",
    meetH: "Zo werkt het ophalen op de luchthaven",
    meet: (h) => `Geef bij het boeken uw vluchtnummer door. De chauffeur houdt rekening met uw werkelijke aankomsttijd, wacht bij de uitgang van de aankomsthal en rijdt u direct naar ${h.name}. Het exacte ontmoetingspunt bevestigen we via WhatsApp.`,
    returnH: "Retourtransfer van het hotel naar de luchthaven",
    returnP: (h) => `De terugrit van ${h.name} naar Antalya Airport kunt u in dezelfde boeking toevoegen. De ophaaltijd bij het hotel stemmen we af op uw vluchttijd.`,
    faqH: "Vragen over deze hoteltransfer",
    faq: (h, r) => [
      [`Hoe lang duurt de transfer van Antalya Airport naar ${h.name}?`, `Meestal ongeveer ${r.durationMin} minuten voor zo'n ${r.distanceKm} km, afhankelijk van het verkeer.`],
      [`Wat kost een privétransfer naar ${h.name}?`, `De Standard Sedan kost €${r.prices["standard-sedan"]} en de VIP Van €${r.prices["vip-van"]} voor het hele voertuig, enkele reis.`],
      ["Moet ik vooraf betalen?", "Nee. U betaalt de chauffeur na de rit contant in euro. Geen online betaling of kaartgegevens nodig."],
      ["Wat als mijn vlucht vertraagd is?", "Met uw vluchtnummer wordt het ophalen afgestemd op de werkelijke aankomsttijd."],
      ["Is er een kinderzitje?", "Ja. Geef het aantal kinderzitjes op in het boekingsformulier."],
      ["Kan ik gratis annuleren?", "Ja, tot 24 uur voor de ophaaltijd."]
    ],
    nearbyH: (h) => `Andere hotels in ${h.area}`,
    routeLink: (r) => `Alle transfers naar ${r.destination}`,
    hubLink: "Ander hotel zoeken",
    disclaimer: (h) => `AYT Ride is een onafhankelijke privétransferdienst en is niet verbonden aan ${h.name}.`,
    routeBlockH: "Populaire hotels op deze route",
    book: "Prijs bekijken en boeken",
    perVehicle: "per voertuig"
  },
  ru: {
    hubPath: "/ru/transfer-v-oteli-antalii/",
    path: (slug) => `/ru/transfer-aeroport-antaliya-${slug}/`,
    hubTitle: "Трансфер из аэропорта Антальи в отель | Цены по отелям | AYT Ride",
    hubDescription: "Найдите свой отель и узнайте фиксированную цену частного трансфера из аэропорта Антальи (AYT) в Лару, Белек, Кемер, Сиде и Аланью.",
    hubH1: "Трансфер из аэропорта Антальи в отель — найдите свой отель",
    hubIntro: "Выберите отель, чтобы увидеть цену, время в пути и форму бронирования. Цена указана за автомобиль, а не за человека.",
    title: (h, r) => `Трансфер аэропорт Анталья – ${h.name} | от ${r.prices["standard-sedan"]} € | AYT Ride`,
    description: (h, r) => `Частный трансфер из аэропорта Антальи (AYT) в ${h.name} (${placeName(h.area, "ru")}): около ${r.distanceKm} км, ~${r.durationMin} мин. Седан от ${r.prices["standard-sedan"]} €, VIP Van от ${r.prices["vip-van"]} € за автомобиль. Оплата наличными в евро после поездки.`,
    h1: (h) => `Трансфер из аэропорта Антальи в ${h.name} — частный, по фиксированной цене`,
    intro: (h, r) => `Закажите частный трансфер из аэропорта Антальи (AYT) прямо в ${h.name} (${placeName(h.area, "ru")}). Расстояние около ${r.distanceKm} км, дорога обычно занимает около ${r.durationMin} минут. Цена фиксирована за весь автомобиль, оплата после поездки.`,
    factsH: "Трансфер кратко",
    distance: "Расстояние", time: "Время в пути", sedan: "Standard Sedan (до 3)", vip: "VIP Van (до 6)",
    meetH: "Как проходит встреча в аэропорту",
    meet: (h) => `Укажите номер рейса при бронировании. Водитель ориентируется на фактическое время прилёта, встречает вас у выхода из зоны прилёта и везёт прямо в ${h.name}. Точное место встречи подтверждаем в WhatsApp.`,
    returnH: "Обратный трансфер из отеля в аэропорт",
    returnP: (h) => `Обратный трансфер из ${h.name} в аэропорт Антальи можно добавить в ту же заявку. Точное время выезда согласуем с вами.`,
    faqH: "Вопросы о трансфере в этот отель",
    faq: (h, r) => [
      [`Сколько ехать из аэропорта Антальи до ${h.name}?`, `Обычно около ${r.durationMin} минут, примерно ${r.distanceKm} км, в зависимости от трафика.`],
      [`Сколько стоит частный трансфер в ${h.name}?`, `Standard Sedan — ${r.prices["standard-sedan"]} €, VIP Van — ${r.prices["vip-van"]} € за автомобиль в одну сторону.`],
      ["Нужно ли платить заранее?", "Нет. Вы платите водителю наличными в евро после поездки. Онлайн-оплата и данные карты не нужны."],
      ["Что если рейс задержится?", "По номеру рейса встреча планируется на фактическое время прилёта."],
      ["Есть ли детские кресла?", "Да. Укажите количество детских кресел в форме бронирования."],
      ["Можно отменить бесплатно?", "Да, за 24 часа до времени подачи."]
    ],
    nearbyH: (h) => `Другие отели: ${placeName(h.area, "ru")}`,
    routeLink: (r) => `Все трансферы: ${placeName(r.destination, "ru")}`,
    hubLink: "Найти другой отель",
    disclaimer: (h) => `AYT Ride — независимый сервис частных трансферов и не связан с ${h.name}.`,
    routeBlockH: "Популярные отели на этом маршруте",
    book: "Узнать цену и забронировать",
    perVehicle: "за автомобиль"
  }
};

function hotelRoute(hotel) {
  return catalog.routes.find((route) => route.id === hotel.route);
}

function hotelPath(hotel, language) {
  return hotelCopy[language].path(hotel.slug);
}

function altHotelTags(pathFor) {
  return hotelLanguages.map((code) => {
    const regional = code === "en" ? "en-GB" : `${code}-${code.toUpperCase()}`;
    const href = `${catalog.baseUrl}${pathFor(code)}`;
    return `<link rel="alternate" hreflang="${code}" href="${href}">
  <link rel="alternate" hreflang="${regional}" href="${href}">`;
  }).join("\n  ") + `\n  <link rel="alternate" hreflang="x-default" href="${catalog.baseUrl}${pathFor("en")}">`;
}

function hotelHead(language, title, description, url, alternates, schema, image) {
  const l = languages[language];
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${l.locale}">
  <meta property="og:image" content="${catalog.baseUrl}${image || "/assets/ayt-ride-transfer.jpg"}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${url}">
  ${alternates}
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
  <script type="application/ld+json">${schema}</script>
</head>`;
}

function hotelSchema(hotel, route, language) {
  const t = hotelCopy[language];
  const url = `${catalog.baseUrl}${hotelPath(hotel, language)}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AYT Ride", item: `${catalog.baseUrl}${languages[language].homePath}` },
          { "@type": "ListItem", position: 2, name: t.hubH1.split("—")[0].trim(), item: `${catalog.baseUrl}${t.hubPath}` },
          { "@type": "ListItem", position: 3, name: hotel.name, item: url }
        ]
      },
      {
        "@type": "Service",
        name: t.h1(hotel).split("—")[0].trim(),
        url,
        serviceType: "Private airport transfer",
        provider: { "@type": "Organization", name: "AYT Ride", url: catalog.baseUrl, telephone: `+${catalog.business.whatsapp}` },
        areaServed: ["Antalya Airport (AYT)", hotel.area],
        offers: Object.entries(route.prices).map(([vehicleId, price]) => ({
          "@type": "Offer",
          name: `${catalog.vehicles.find((item) => item.id === vehicleId)?.name || vehicleId} – ${hotel.name}`,
          priceCurrency: catalog.currency,
          price,
          availability: "https://schema.org/InStock"
        }))
      },
      {
        "@type": "FAQPage",
        mainEntity: t.faq(hotel, route).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } }))
      }
    ]
  }, null, 2);
}

function hotelPage(hotel, language) {
  const route = hotelRoute(hotel);
  const t = hotelCopy[language];
  const l = languages[language];
  const url = `${catalog.baseUrl}${hotelPath(hotel, language)}`;
  const nearby = hotels.filter((item) => item.slug !== hotel.slug && (item.route === hotel.route || item.area === hotel.area)).slice(0, 8);
  const routeHref = routePath(route, language) || routePath(route, "en");
  return `${hotelHead(language, t.title(hotel, route), t.description(hotel, route), url, altHotelTags((code) => hotelPath(hotel, code)), hotelSchema(hotel, route, language), route.image)}
<body data-route-id="${route.id}" data-hotel-name="${escapeHtml(hotel.name)}">
${header(language)}
  <main>
    <section class="page-hero route-hero">
      <div class="shell route-hero-grid">
        <div class="route-hero-copy">
          <p class="eyebrow">${escapeHtml(l.eyebrow)}</p>
          <h1>${escapeHtml(t.h1(hotel))}</h1>
          <p>${escapeHtml(t.intro(hotel, route))}</p>
          ${routeVisual(route, language)}
          <div class="route-price-band">
            <span><small>Standard Sedan</small><strong>${money(route.prices["standard-sedan"])} TOTAL</strong></span>
            <span><small>VIP Van</small><strong>${money(route.prices["vip-van"])} TOTAL</strong></span>
            <span><small>${escapeHtml(t.distance)}</small><strong>${route.distanceKm} km / ${route.durationMin} min</strong></span>
          </div>
        </div>
        ${bookingForm(language, route.id)}
      </div>
    </section>
    <section class="article-wrap">
      <article class="article route-article">
        <section class="route-facts" aria-label="${escapeHtml(t.factsH)}">
          <h2>${escapeHtml(t.factsH)}</h2>
          <div class="route-price-band">
            <span><small>${escapeHtml(t.distance)}</small><strong>~${route.distanceKm} km</strong></span>
            <span><small>${escapeHtml(t.time)}</small><strong>~${route.durationMin} min</strong></span>
            <span><small>${escapeHtml(t.sedan)}</small><strong>${money(route.prices["standard-sedan"])}</strong></span>
            <span><small>${escapeHtml(t.vip)}</small><strong>${money(route.prices["vip-van"])}</strong></span>
          </div>
        </section>
        <h2>${escapeHtml(t.meetH)}</h2>
        <p>${escapeHtml(t.meet(hotel))}</p>
        <h2>${escapeHtml(t.returnH)}</h2>
        <p>${escapeHtml(t.returnP(hotel))}</p>
        ${routeConversionBlocks(language)}
        <h2>${escapeHtml(t.faqH)}</h2>
        <div class="faq-grid single">
          ${t.faq(hotel, route).map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}
        </div>
        ${nearby.length ? `<h2>${escapeHtml(t.nearbyH(hotel))}</h2>
        <div class="adjacent-links">${nearby.map((item) => `<a href="${hotelPath(item, language)}">${escapeHtml(item.name)}</a>`).join("")}</div>` : ""}
        <div class="adjacent-links"><a href="${routeHref}">${escapeHtml(t.routeLink(route))}</a><a href="${t.hubPath}">${escapeHtml(t.hubLink)}</a></div>
        <p><small>${escapeHtml(t.disclaimer(hotel))}</small></p>
      </article>
    </section>
  </main>
${footer(language)}
  ${mobileBar(language)}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function hotelHubPage(language) {
  const t = hotelCopy[language];
  const url = `${catalog.baseUrl}${t.hubPath}`;
  const groups = new Map();
  hotels.forEach((hotel) => {
    const route = hotelRoute(hotel);
    const key = route.destination;
    if (!groups.has(key)) groups.set(key, { route, items: [] });
    groups.get(key).items.push(hotel);
  });
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: t.hubH1,
    itemListElement: hotels.map((hotel, index) => ({ "@type": "ListItem", position: index + 1, name: hotel.name, url: `${catalog.baseUrl}${hotelPath(hotel, language)}` }))
  }, null, 2);
  return `${hotelHead(language, t.hubTitle, t.hubDescription, url, altHotelTags((code) => hotelCopy[code].hubPath), schema)}
<body>
${header(language)}
  <main>
    <section class="page-hero"><div class="shell"><p class="eyebrow">${escapeHtml(languages[language].eyebrow)}</p><h1>${heroTitleMarkup(t.hubH1)}</h1><p>${escapeHtml(t.hubIntro)}</p></div></section>
    <section class="article-wrap">
      <article class="article route-article">
        ${[...groups.values()].map(({ route, items }) => `<h2>${escapeHtml(placeName(route.destination, language))} — ${money(route.prices["standard-sedan"])} ${escapeHtml(t.perVehicle)}</h2>
        <div class="adjacent-links">${items.map((hotel) => `<a href="${hotelPath(hotel, language)}">${escapeHtml(hotel.name)}</a>`).join("")}</div>`).join("\n        ")}
        <p><a class="primary-btn" href="${languages[language].homePath}#booking">${escapeHtml(t.book)}</a></p>
      </article>
    </section>
  </main>
${footer(language)}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function routeHotelLinks(route, language) {
  const copyLang = hotelCopy[language] ? language : "en";
  const t = hotelCopy[copyLang];
  const items = hotels.filter((hotel) => hotel.route === route.id || (route.id === "lara" && hotel.route === "kundu") || (route.id === "side" && ["manavgat", "colakli"].includes(hotel.route)) || (route.id === "kemer" && ["beldibi", "goynuk", "tekirova"].includes(hotel.route)) || (route.id === "alanya" && ["okurcalar", "avsallar", "turkler"].includes(hotel.route)));
  if (!items.length) return "";
  return `<h2>${escapeHtml(t.routeBlockH)}</h2>
        <div class="adjacent-links">${items.slice(0, 12).map((hotel) => `<a href="${hotelPath(hotel, copyLang)}">${escapeHtml(hotel.name)}</a>`).join("")}<a href="${t.hubPath}">${escapeHtml(t.hubLink)}</a></div>`;
}

function hotelUrls() {
  return hotelLanguages.flatMap((language) => [hotelCopy[language].hubPath, ...hotels.map((hotel) => hotelPath(hotel, language))]);
}
// ---------------------------------------------------------------------------

function routeLanguagesFor(route) {
  return routeLanguages.filter((language) => route.slugs?.[language] && route.content?.[language]);
}

function write(file, content) {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content.trimStart(), "utf8");
}

function ensureCommercialHubAlternates() {
  const searchTitles = {
    "/antalya-airport-transfer-prices/": "Antalya Airport Transfer Prices 2026 | AYT Ride",
    "/antalya-airport-taxi-vs-private-transfer/": "Antalya Airport Taxi vs Private Transfer | AYT Ride",
    "/de/flughafen-antalya-transfer-preise/": "Flughafen Antalya Transfer Preise 2026 | AYT Ride",
    "/nl/antalya-airport-transfer-prijzen/": "Antalya Airport transfer prijzen 2026 | AYT Ride",
    "/ru/ceny-transfera-aeroport-antaliya/": "Цены на трансфер из аэропорта Антальи 2026 | AYT Ride"
  };
  const groups = [
    {
      en: "/antalya-airport-transfer-prices/",
      de: "/de/flughafen-antalya-transfer-preise/",
      pl: "/pl/ceny-transferow-lotnisko-antalya/",
      ru: "/ru/ceny-transfera-aeroport-antaliya/",
      nl: "/nl/antalya-airport-transfer-prijzen/"
    },
    {
      en: "/antalya-airport-taxi-vs-private-transfer/",
      de: "/de/flughafen-antalya-taxi-oder-privattransfer/",
      pl: "/pl/taksowka-czy-prywatny-transfer-antalya/",
      ru: "/ru/taksi-ili-chastnyy-transfer-aeroport-antaliya/",
      nl: "/nl/antalya-airport-taxi-of-prive-transfer/"
    }
  ];

  for (const group of groups) {
    const tags = [
      ...Object.entries(group).map(([language, url]) => `  <link rel="alternate" hreflang="${language}" href="${catalog.baseUrl}${url}">`),
      `  <link rel="alternate" hreflang="x-default" href="${catalog.baseUrl}${group.en}">`
    ].join("\n");

    for (const url of Object.values(group)) {
      const file = path.join(root, url.replace(/^\//, ""), "index.html");
      if (!fs.existsSync(file)) throw new Error(`Missing commercial hub: ${url}`);
      let html = fs.readFileSync(file, "utf8");
      const canonical = `<link rel="canonical" href="${catalog.baseUrl}${url}">`;
      if (!html.includes(canonical)) throw new Error(`Commercial hub canonical mismatch: ${url}`);
      if (!html.includes("hreflang=")) html = html.replace(canonical, `${canonical}\n${tags}`);
      if (!html.includes('rel="icon"')) html = html.replace("</head>", `  <link rel="icon" type="image/svg+xml" href="${favicon()}">\n</head>`);
      html = html
        .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(searchTitles[url] || html.match(/<title>([^<]*)<\/title>/)?.[1] || "AYT Ride")}</title>`)
        .replace(/\/assets\/site\.css(?:\?v=[^"']+)?/g, `/assets/site.css?v=${buildStamp}`)
        .replace(/\/assets\/catalog\.js(?:\?v=[^"']+)?/g, `/assets/catalog.js?v=${buildStamp}`)
        .replace(/\/assets\/app\.js(?:\?v=[^"']+)?/g, `/assets/app.js?v=${buildStamp}`);
      fs.writeFileSync(file, html, "utf8");
    }
  }
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}


// Russian place names: [nominative, accusative after "в", genitive after "до/из"]
const ruPlaces = {"Lara / Kundu": ["Лара / Кунду", "Лару / Кунду", "Лары / Кунду"], "Kundu": ["Кунду", "Кунду", "Кунду"], "Belek / Kadriye": ["Белек / Кадрие", "Белек / Кадрие", "Белека / Кадрие"], "Kadriye": ["Кадрие", "Кадрие", "Кадрие"], "Kemer": ["Кемер", "Кемер", "Кемера"], "Tekirova": ["Текирова", "Текирову", "Текировы"], "Çamyuva": ["Чамьюва", "Чамьюву", "Чамьювы"], "Kiriş": ["Кириш", "Кириш", "Кириша"], "Göynük": ["Гёйнюк", "Гёйнюк", "Гёйнюка"], "Beldibi": ["Бельдиби", "Бельдиби", "Бельдиби"], "Side / Manavgat": ["Сиде / Манавгат", "Сиде / Манавгат", "Сиде / Манавгата"], "Manavgat": ["Манавгат", "Манавгат", "Манавгата"], "Çolaklı": ["Чолаклы", "Чолаклы", "Чолаклы"], "Kumköy": ["Кумкёй", "Кумкёй", "Кумкёй"], "Evrenseki": ["Эвренсеки", "Эвренсеки", "Эвренсеки"], "Alanya": ["Аланья", "Аланью", "Аланьи"], "Mahmutlar": ["Махмутлар", "Махмутлар", "Махмутлара"], "Konaklı": ["Конаклы", "Конаклы", "Конаклы"], "Türkler": ["Тюрклер", "Тюрклер", "Тюрклера"], "Avsallar": ["Авсаллар", "Авсаллар", "Авсаллара"], "Okurcalar": ["Окурджалар", "Окурджалар", "Окурджалара"], "Kaleici / Old Town": ["Калеичи (Старый город)", "Калеичи (Старый город)", "Калеичи (Старого города)"], "Konyaalti": ["Коньяалты", "Коньяалты", "Коньяалты"], "Lara": ["Лара", "Лару", "Лары"], "Belek": ["Белек", "Белек", "Белека"], "Side": ["Сиде", "Сиде", "Сиде"], "Sorgun, Manavgat": ["Соргун, Манавгат", "Соргун, Манавгат", "Соргуна, Манавгат"], "Kızılağaç, Manavgat": ["Кызылагач, Манавгат", "Кызылагач, Манавгат", "Кызылагача, Манавгат"], "Antalya Airport (AYT)": ["Аэропорт Анталья (AYT)", "Аэропорт Анталья (AYT)", "Аэропорт Анталья (AYT)"], "Lara Beach": ["пляж Лара", "пляж Лара", "пляж Лара"], "Aksu hotel zone": ["отельная зона Аксу", "отельная зона Аксу", "отельная зона Аксу"], "The Land of Legends area": ["район The Land of Legends", "район The Land of Legends", "район The Land of Legends"], "Belek golf resorts": ["гольф-отели Белека", "гольф-отели Белека", "гольф-отели Белека"], "Kemer centre": ["центр Кемера", "центр Кемера", "центр Кемера"], "Titreyengöl": ["Титренгёль", "Титренгёль", "Титренгёль"], "Ilıca": ["Ылыджа", "Ылыджа", "Ылыджа"], "Side west hotel zone": ["западная отельная зона Сиде", "западная отельная зона Сиде", "западная отельная зона Сиде"], "Kumköy Beach": ["пляж Кумкёй", "пляж Кумкёй", "пляж Кумкёй"], "Evrenseki Beach": ["пляж Эвренсеки", "пляж Эвренсеки", "пляж Эвренсеки"], "Side west resort zone": ["западная курортная зона Сиде", "западная курортная зона Сиде", "западная курортная зона Сиде"], "Alanya centre": ["центр Аланьи", "центр Аланьи", "центр Аланьи"]};
function placeName(name, language, form = 0) {
  if (language !== "ru") return name;
  const forms = ruPlaces[name];
  return forms ? forms[form] : name;
}

function money(value) {
  return `€${Number(value).toFixed(0)}`;
}

function routeSearchSnippet(route, language) {
  const destination = route.destination;
  const shortDestination = route.id === "lara" ? "Lara Beach" : destination.split(" / ")[0];
  const sedan = money(route.prices["standard-sedan"]);
  const vip = money(route.prices["vip-van"]);
  const snippets = {
    en: {
      title: `Antalya Airport to ${shortDestination} Transfer & Taxi – From ${sedan}, ${route.durationMin} Min`,
      description: `Private Antalya Airport to ${destination} transfer: ${route.distanceKm} km, about ${route.durationMin} min. Sedan ${sedan}, VIP Van ${vip} total per vehicle. Pay after the ride, free cancellation up to 24 h.`
    },
    de: {
      title: `Transfer Flughafen Antalya – ${shortDestination}: ab ${route.prices["standard-sedan"]} €, ${route.durationMin} Min | AYT Ride`,
      description: `Privattransfer vom Flughafen Antalya nach ${destination}: ${route.distanceKm} km, ca. ${route.durationMin} Min. Sedan ${route.prices["standard-sedan"]} €, VIP Van ${route.prices["vip-van"]} € pro Fahrzeug. Bar in Euro nach der Fahrt, bis 24 h kostenlos stornierbar.`
    },
    pl: {
      title: `Transfer lotnisko Antalya – ${destination.split(" / ")[0]}: od ${route.prices["standard-sedan"]} €, ${route.durationMin} min | AYT Ride`,
      description: `Prywatny transfer z lotniska Antalya do ${destination}: ${route.distanceKm} km, około ${route.durationMin} min. Sedan ${sedan}, VIP Van ${vip} za pojazd. Płatność po przejeździe, bezpłatna anulacja do 24 h.`
    },
    ru: {
      title: `Трансфер из аэропорта Анталии в ${placeName(destination.split(" / ")[0], "ru", 1)}: ${route.durationMin} мин, от ${sedan} | AYT Ride`,
      description: `Частный трансфер из аэропорта Анталья (AYT) в ${placeName(destination, "ru", 1)}: ${route.distanceKm} км, около ${route.durationMin} мин. Седан ${sedan}, VIP Van ${vip} за автомобиль. Оплата наличными в евро после поездки.`
    },
    nl: {
      title: `Transfer Antalya Airport – ${destination.split(" / ")[0]}: vanaf €${route.prices["standard-sedan"]}, ${route.durationMin} min | AYT Ride`,
      description: `Privétransfer van Antalya Airport naar ${destination}: ${route.distanceKm} km, circa ${route.durationMin} min. Sedan ${sedan}, VIP Van ${vip} per voertuig. Betalen na de rit, gratis annuleren tot 24 uur.`
    }
  };
  return snippets[language] || snippets.en;
}

function heroTitleMarkup(title) {
  const [main, sub] = String(title).split("—").map((part) => part.trim());
  if (!sub) return escapeHtml(title);
  return `<span class="hero-title-main">${escapeHtml(main)}</span><span class="hero-title-sub">${escapeHtml(sub)}</span>`;
}

function routePath(route, language) {
  const slug = route.slugs?.[language];
  if (!slug) return null;
  return language === "en" ? `/${slug}/` : `/${language}/${slug}/`;
}

function altHomeTags(currentLang) {
  return Object.entries(languages).map(([code, item]) => {
    const regional = code === "en" ? "en-GB" : `${code}-${code.toUpperCase()}`;
    return `<link rel="alternate" hreflang="${code}" href="${catalog.baseUrl}${item.homePath}">
  <link rel="alternate" hreflang="${regional}" href="${catalog.baseUrl}${item.homePath}">`;
  }).join("\n  ") + `\n  <link rel="alternate" hreflang="x-default" href="${catalog.baseUrl}/">`;
}

function altRouteTags(route) {
  return routeLanguagesFor(route).map((code) => {
    const regional = code === "en" ? "en-GB" : `${code}-${code.toUpperCase()}`;
    const href = `${catalog.baseUrl}${routePath(route, code)}`;
    return `<link rel="alternate" hreflang="${code}" href="${href}">
  <link rel="alternate" hreflang="${regional}" href="${href}">`;
  }).join("\n  ") + `\n  <link rel="alternate" hreflang="x-default" href="${catalog.baseUrl}${routePath(route, "en")}">`;
}

function favicon() {
  return "/favicon.svg";
}

function hotelAreaShowcase(language) {
  const copy = {
    en: { eyebrow: "Resort pickup areas", title: "Transfer planning for Antalya's hotel zones", text: "Choose the resort area first, then add the exact hotel, lobby or villa address in the request.", action: "View route" },
    de: { eyebrow: "Hotel-Abholgebiete", title: "Transfers zu Antalyas Hotelregionen", text: "Wählen Sie zuerst die Hotelregion und geben Sie danach Hotel, Lobby oder Villa im Formular an.", action: "Route ansehen" },
    pl: { eyebrow: "Strefy odbioru z hoteli", title: "Transfer do hotelowych regionów Antalyi", text: "Najpierw wybierz region, a następnie wpisz dokładny hotel, lobby lub adres willi.", action: "Zobacz trasę" },
    ru: { eyebrow: "Зоны отелей", title: "Трансферы в отельные районы Антальи", text: "Сначала выберите район, затем укажите точный отель, лобби или адрес виллы.", action: "Смотреть маршрут" },
    nl: { eyebrow: "Hotelophaalgebieden", title: "Transfers naar de hotelzones van Antalya", text: "Kies eerst de regio en voeg daarna het hotel, de lobby of het villa-adres toe.", action: "Route bekijken" }
  };
  const item = copy[language] || copy.en;
  const areas = [
    { id: "lara", label: "Lara & Kundu", detail: "Beach resorts and Aksu hotels", image: "/assets/routes/lara-kundu.jpg" },
    { id: "belek", label: "Belek & Kadriye", detail: "Golf resorts and family stays", image: "/assets/routes/belek-kadriye.jpg" },
    { id: "side", label: "Side & Manavgat", detail: "Coastal hotels and historic Side", image: "/assets/routes/side-manavgat.jpg" },
    { id: "kumkoy", label: "Kumköy", detail: "Beachfront resorts west of Side", image: "/assets/routes/side-manavgat.jpg" },
    { id: "evrenseki", label: "Evrenseki", detail: "Resort hotels between Çolaklı and Kumköy", image: "/assets/routes/belek-kadriye.jpg" }
  ].map((area) => {
    const route = commercialRoutes.find((item) => item.id === area.id);
    return { ...area, href: routePath(route, language) || routePath(route, "en") };
  });
  return `<section class="hotel-showcase">
      <div class="shell">
        <div class="section-head hotel-showcase-head">
          <div><p class="mini-label">${escapeHtml(item.eyebrow)}</p><h2>${escapeHtml(item.title)}</h2></div>
          <p class="section-copy">${escapeHtml(item.text)}</p>
        </div>
        <div class="hotel-card-grid">
          ${areas.map((area) => `<a class="hotel-area-card" href="${area.href}">
            <img src="${area.image}" alt="${escapeHtml(area.label)} hotel transfer area" loading="lazy">
            <span class="hotel-area-overlay"></span>
            <span class="hotel-area-content"><small>${escapeHtml(item.eyebrow)}</small><strong>${escapeHtml(area.label)}</strong><em>${escapeHtml(area.detail)}</em><b>${escapeHtml(item.action)} <span aria-hidden="true">→</span></b></span>
          </a>`).join("")}
        </div>
      </div>
    </section>`;
}

function destinationAreas(route, language) {
  const areas = {
    lara: ["Lara", "Kundu", "Lara Beach", "Aksu hotel zone"],
    belek: ["Belek", "Kadriye", "The Land of Legends area", "Belek golf resorts"],
    kemer: ["Beldibi", "Göynük", "Kemer centre", "Kiriş", "Çamyuva", "Tekirova"],
    side: ["Side", "Evrenseki", "Kumköy", "Çolaklı", "Manavgat", "Titreyengöl"],
    kumkoy: ["Kumköy", "Ilıca", "Side west hotel zone", "Kumköy Beach"],
    evrenseki: ["Evrenseki", "Çolaklı", "Evrenseki Beach", "Side west resort zone"],
    alanya: ["Okurcalar", "Avsallar", "Türkler", "Konaklı", "Alanya centre", "Mahmutlar"]
  };
  const copy = {
    en: { title: "Popular hotel and resort areas", text: "Choose the exact hotel or accommodation in the booking form so the pickup and route can be confirmed accurately." },
    de: { title: "Beliebte Hotel- und Urlaubsgebiete", text: "Geben Sie im Buchungsformular das genaue Hotel oder die Unterkunft an, damit Abholung und Route korrekt bestätigt werden können." },
    pl: { title: "Popularne hotele i regiony wypoczynkowe", text: "Podaj w formularzu dokładny hotel lub miejsce zakwaterowania, aby potwierdzić odbiór i trasę." },
    ru: { title: "Популярные отельные и курортные районы", text: "Укажите в форме точный отель или адрес проживания, чтобы правильно подтвердить маршрут и встречу." }
  };
  const item = copy[language] || copy.en;
  return `<h2>${item.title}</h2><p>${item.text}</p><div class="area-links">${(areas[route.id] || []).map((area) => `<span>${escapeHtml(placeName(area, language))}</span>`).join("")}</div>`;
}

function routeQuickFacts(route, language) {
  const copy = {
    en: { title: "Route at a glance", distance: "Distance", time: "Typical transfer time", sedan: "Sedan from", vip: "VIP Van from", price: "Fixed price per vehicle" },
    de: { title: "Route auf einen Blick", distance: "Entfernung", time: "Übliche Fahrzeit", sedan: "Sedan ab", vip: "VIP Van ab", price: "Festpreis pro Fahrzeug" },
    pl: { title: "Trasa w skrócie", distance: "Odległość", time: "Typowy czas przejazdu", sedan: "Sedan od", vip: "VIP Van od", price: "Stała cena za pojazd" },
    ru: { title: "Маршрут кратко", distance: "Расстояние", time: "Обычное время в пути", sedan: "Sedan от", vip: "VIP Van от", price: "Фиксированная цена за автомобиль" },
    nl: { title: "Route in het kort", distance: "Afstand", time: "Gebruikelijke reistijd", sedan: "Sedan vanaf", vip: "VIP Van vanaf", price: "Vaste prijs per voertuig" }
  };
  const t = copy[language] || copy.en;
  return `<section class="route-facts" aria-label="${escapeHtml(t.title)}">
    <h2>${escapeHtml(t.title)}</h2>
    <div class="route-price-band">
      <span><small>${escapeHtml(t.distance)}</small><strong>${route.distanceKm} km</strong></span>
      <span><small>${escapeHtml(t.time)}</small><strong>~${route.durationMin} min</strong></span>
      <span><small>${escapeHtml(t.sedan)}</small><strong>${money(route.prices["standard-sedan"])}</strong></span>
      <span><small>${escapeHtml(t.vip)}</small><strong>${money(route.prices["vip-van"])}</strong></span>
    </div>
    <p><strong>${escapeHtml(t.price)}</strong></p>
  </section>`;
}

function routeVisual(route, language = "en") {
  if (!route.image) return "";
  const alt = route.imageAlt || `${route.destination} private transfer route`;
  return `<figure class="route-visual-card">
            <img src="${escapeHtml(route.image)}" alt="${escapeHtml(alt)}" loading="eager" fetchpriority="high">
            <figcaption>
              <span>${escapeHtml(placeName(route.origin, language))}</span>
              <strong>${escapeHtml(placeName(route.destination, language))}</strong>
              <small>${route.distanceKm} km / ${route.durationMin} min</small>
            </figcaption>
          </figure>`;
}

function header(language) {
  const l = languages[language];
  return `
  <header class="topbar">
    <div class="shell nav">
      <a class="brand" href="${l.homePath}" aria-label="AYT Ride home">
        <span class="brand-mark" aria-hidden="true">AYT</span>
        <span>
          <strong>AYT Ride</strong>
          <small>${catalog.business.tagline}</small>
        </span>
      </a>
      <nav class="nav-links" aria-label="Primary navigation">
        <a href="${l.homePath}#booking">${l.navBook}</a>
        <a href="${language === "de" ? "/de/ratgeber/" : "/blog/"}">${language === "de" ? "Ratgeber" : l.navBlog}</a>
        <a href="${l.homePath}#routes">${l.navRoutes}</a>
        <span class="language-switch" aria-label="Language options">
          ${Object.entries(languages).map(([code, item]) => `<a class="${code === language ? "active" : ""}" href="${item.homePath}" aria-label="${code.toUpperCase()}">${item.label}</a>`).join("")}
        </span>
        <a class="nav-cta" id="topWhatsapp" target="_blank" rel="noopener">${l.navWhatsapp}</a>
      </nav>
    </div>
  </header>`;
}

function footer(language) {
  const l = languages[language];
  const priorityRouteLinks = ["lara", "belek", "kemer", "side", "alanya"]
    .map((id) => commercialRoutes.find((route) => route.id === id))
    .filter((route) => route && routePath(route, language))
    .map((route) => `<a href="${routePath(route, language)}">${escapeHtml(placeName(route.destination.split(" / ")[0], language))}</a>`)
    .join("");
  return `
  <footer class="footer">
    <div class="shell footer-grid">
      <div>
        <strong>AYT Ride</strong>
        <p>${l.footer}</p>
      </div>
      <div>
        ${priorityRouteLinks}
        <a href="mailto:${catalog.business.bookingEmail}">${catalog.business.bookingEmail}</a>
        <a href="https://wa.me/${catalog.business.whatsapp}" target="_blank" rel="noopener">WhatsApp ${catalog.business.displayWhatsapp}</a>
        <a href="${(hotelCopy[language] || hotelCopy.en).hubPath}">${({ de: "Hoteltransfers", ru: "Трансфер в отели", pl: "Transfery do hoteli", nl: "Hoteltransfers" })[language] || "Hotel transfers"}</a>
${language === "ru" ? `        <a href="${ruGuideHub}">Гид</a>
` : ""}        <a href="/about/">About</a>
        <a href="/contact/">Contact</a>
        <a href="/privacy/">Privacy</a>
        <a href="/terms/">Terms</a>
      </div>
    </div>
  </footer>`;
}

function counter(id, label, value) {
  return `
    <div class="counter">
      <span>${label}</span>
      <div>
        <button type="button" data-counter="${id}" data-delta="-1" aria-label="Decrease ${id}">-</button>
        <b id="${id}Value">${value}</b>
        <button type="button" data-counter="${id}" data-delta="1" aria-label="Increase ${id}">+</button>
      </div>
    </div>`;
}

function bookingForm(language, routeId = "") {
  const l = languages[language];
  const route = catalog.routes.find((item) => item.id === routeId);
  const places = [...new Set(catalog.routes.flatMap((item) => [item.origin || "Antalya Airport (AYT)", item.destination]).filter(Boolean))];
  const options = (selected) => places.map((place) => `<option value="${escapeHtml(place)}"${place === selected ? " selected" : ""}>${escapeHtml(placeName(place, language))}</option>`).join("");
  return `
    <section class="booking-card" id="booking" aria-labelledby="bookingTitle" data-nosnippet>
      <div class="booking-card-head">
        <div>
          <p class="mini-label">${l.getPrice}</p>
          <h2 id="bookingTitle">${l.transferRequest}</h2>
        </div>
        <span class="live-pill" id="capacityStatus">Vehicle fits</span>
      </div>

      <form id="bookingForm" novalidate data-prefill-route="${routeId}">
        <div class="booking-step" id="quoteStep">
          <span class="step-badge">${l.priceStep}</span>
          <div class="segment-control" role="group" aria-label="Trip type">
            <button type="button" class="segment active" data-trip="oneway" aria-pressed="true">${l.oneWay}</button>
            <button type="button" class="segment" data-trip="return" aria-pressed="false">${l.returnTrip}</button>
          </div>
          <div class="route-fields">
            <label>
              <span>${l.pickup}</span>
              <select id="pickup" name="pickup" required>${options(route?.origin || "Antalya Airport (AYT)")}</select>
            </label>
            <button class="swap-btn" type="button" id="swapRoute" aria-label="Swap pickup and destination" title="Swap route">↔</button>
            <label>
              <span>${l.destination}</span>
              <select id="dropoff" name="dropoff" required>${options(route?.destination || "Lara / Kundu")}</select>
            </label>
          </div>
          <div class="custom-route hidden" id="customRouteFields">
            <label>
              <span>${l.pickup}</span>
              <input id="pickupDetail" name="pickup_detail" placeholder="Hotel, villa or address">
            </label>
            <label>
              <span>${l.destination}</span>
              <input id="dropoffDetail" name="dropoff_detail" placeholder="Hotel, villa or address">
            </label>
          </div>
          <div class="form-grid two">
            <label>
              <span>${l.date}</span>
              <input id="pickupDate" name="pickup_date" type="date" required>
            </label>
            <label>
              <span>${l.passengers}</span>
              <div class="counter compact-counter">
                <div>
                  <button type="button" data-counter="passengers" data-delta="-1" aria-label="Decrease passengers">-</button>
                  <b id="passengersValue">2</b>
                  <button type="button" data-counter="passengers" data-delta="1" aria-label="Increase passengers">+</button>
                </div>
              </div>
            </label>
          </div>
          <button class="primary-btn price-btn" type="button" id="seeFixedPrice">
            <span>${l.seePrice}</span>
            <strong id="quoteTotalPreview">→</strong>
          </button>
        </div>

        <div class="quote-panel hidden" id="quotePanel" aria-live="polite">
          <div class="quote-summary">
            <span>${l.perVehicle}</span>
            <strong id="quoteTotal">€30 TOTAL</strong>
            <small id="quoteMeta">Standard Sedan / per vehicle</small>
          </div>
          <button class="upsell-btn hidden" type="button" id="returnUpsell">${l.returnUpsell}</button>
        </div>

        <div class="booking-step hidden" id="bookStep">
          <span class="step-badge">${l.bookStep}</span>
          <div class="vehicle-grid" id="vehicleGrid" aria-label="${l.vehicle}"></div>
          <div class="form-grid three">
            <label>
              <span>${l.time}</span>
              <input id="pickupTime" name="pickup_time" type="time" required>
            </label>
            <label>
              <span>${l.flight}</span>
              <input id="flightNumber" name="flight_number" placeholder="TK2420">
            </label>
            <label>
              <span>${l.hotel}</span>
              <input id="hotelAddress" name="hotel_address" placeholder="Hotel, villa or address">
            </label>
          </div>
          <div class="form-grid two hidden" id="returnFields">
            <label>
              <span>${l.returnTrip} date</span>
              <input id="returnDate" name="return_date" type="date">
            </label>
            <label>
              <span>${l.returnTrip} time</span>
              <input id="returnTime" name="return_time" type="time">
            </label>
          </div>
          <div class="counter-row" aria-label="Passenger details">
            ${counter("luggage", l.suitcases, 2)}
            ${counter("childSeats", l.childSeats, 0)}
          </div>
          <div class="form-grid two">
            <label>
              <span>${l.name}</span>
              <input id="guestName" name="name" autocomplete="name" placeholder="${l.name}" required>
            </label>
            <label>
              <span>${l.phone}</span>
              <input id="guestPhone" name="phone" autocomplete="tel" placeholder="+49 170 0000000" required>
            </label>
          </div>
          <label>
            <span>${l.email}</span>
            <input id="guestEmail" name="email" autocomplete="email" type="email" placeholder="you@example.com">
          </label>
          <label class="affiliate-code-field">
            <span>${l.affiliate}</span>
            <input id="affiliateCode" name="affiliate_code" autocomplete="off" maxlength="32" placeholder="${l.affiliatePlaceholder}">
            <small id="affiliateCodeStatus" aria-live="polite"></small>
          </label>
          <label>
            <span>${l.notes}</span>
            <textarea id="notes" name="notes" placeholder="Baby seat, golf bags, hotel block, pickup sign name..."></textarea>
          </label>
          <div class="quote-box">
            <div>
              <span>${l.perVehicle}</span>
              <strong id="quoteNote">Fixed total price per vehicle</strong>
              <small>${l.noPayment}</small>
            </div>
            <div>
              <span>${l.paymentTitle}</span>
              <strong>Cash</strong>
              <small>${l.noPayment}</small>
            </div>
          </div>
          <div class="actions">
            <button class="primary-btn reserve-btn" type="submit" id="confirmBooking">
              <span class="reserve-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" focusable="false"><path d="M7 5h10a3 3 0 0 1 3 3v7.5a3 3 0 0 1-3 3H8.4l-4 2.5v-13A3 3 0 0 1 7 5Z" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m8 12 2.3 2.3L16.5 9" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
              <span class="reserve-copy">
                <strong>${l.confirm}</strong>
                <small>WhatsApp + booking record</small>
              </span>
              <span class="reserve-arrow" aria-hidden="true">→</span>
            </button>
            <button class="secondary-btn" type="button" id="copyRequest">${l.copy}</button>
          </div>
          <p class="form-note">${l.noPayment}</p>
          <p class="booking-status" id="bookingStatus" role="status"></p>
        </div>
      </form>
    </section>`;
}

function homeSchema(language) {
  const l = languages[language];
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${catalog.baseUrl}/#website`,
        name: "AYT Ride",
        url: catalog.baseUrl,
        inLanguage: Object.keys(languages)
      },
      {
        "@type": "Service",
        "@id": `${catalog.baseUrl}/#service`,
        name: language === "de" ? "Antalya Flughafentransfer" : "Antalya Airport private transfer",
        url: `${catalog.baseUrl}${l.homePath}`,
        serviceType: "Private airport transfer",
        areaServed: ["Antalya Airport", "Lara", "Belek", "Side", "Kemer", "Alanya"],
        provider: {
          "@type": "Organization",
          name: "AYT Ride",
          url: catalog.baseUrl,
          email: catalog.business.bookingEmail,
          telephone: `+${catalog.business.whatsapp}`
        },
        offers: visibleRoutes.slice(0, 5).map((route) => ({
          "@type": "Offer",
          name: `${route.origin} to ${route.destination}`,
          priceCurrency: catalog.currency,
          price: route.prices["standard-sedan"],
          availability: "https://schema.org/InStock"
        }))
      }
    ]
  }, null, 2);
}


// ---- Homepage: fare board, hotel finder, mobile bar -----------------------
const fareRegions = [
  { name: { en: "Antalya city & Lara", de: "Antalya Stadt & Lara", pl: "Antalya miasto i Lara", ru: "Анталья и Лара", nl: "Antalya stad & Lara" }, image: "/assets/routes/lara-kundu.jpg", ids: ["lara", "kundu", "oldtown", "konyaalti"] },
  { name: { en: "Belek & Kadriye", de: "Belek & Kadriye", pl: "Belek i Kadriye", ru: "Белек и Кадрие", nl: "Belek & Kadriye" }, image: "/assets/routes/belek-kadriye.jpg", ids: ["belek", "kadriye"] },
  { name: { en: "Side & Manavgat", de: "Side & Manavgat", pl: "Side i Manavgat", ru: "Сиде и Манавгат", nl: "Side & Manavgat" }, image: "/assets/routes/side-manavgat.jpg", ids: ["side", "manavgat", "kumkoy", "colakli", "evrenseki"] },
  { name: { en: "Kemer coast", de: "Kemer-Küste", pl: "Wybrzeże Kemer", ru: "Побережье Кемера", nl: "Kust van Kemer" }, image: "/assets/routes/kemer.jpg", ids: ["beldibi", "goynuk", "kemer", "kiris", "camyuva", "tekirova"] },
  { name: { en: "Alanya coast", de: "Alanya-Küste", pl: "Wybrzeże Alanyi", ru: "Побережье Аланьи", nl: "Kust van Alanya" }, image: "/assets/routes/alanya.jpg", ids: ["okurcalar", "avsallar", "turkler", "konakli", "alanya", "mahmutlar"] }
];

const homeUi = {
  en: { from: "from", book: "Book", finderLabel: "Already booked a hotel?", finderPlaceholder: "Type your hotel, e.g. Rixos", finderEmpty: "Not in the list? Choose your area in the form.", finderAll: "All hotels", barPrice: "See price", sedan: "Sedan, up to 3", vip: "VIP Van, up to 6", boardNote: "Prices are for the whole vehicle, one way, from Antalya Airport (AYT).", promise: ["WhatsApp first", "Flight-aware pickup", "Pay on arrival", "Fixed route price"] },
  de: { from: "ab", book: "Buchen", finderLabel: "Hotel schon gebucht?", finderPlaceholder: "Hotelname eingeben, z. B. Rixos", finderEmpty: "Nicht dabei? Wählen Sie Ihre Region im Formular.", finderAll: "Alle Hotels", barPrice: "Preis sehen", sedan: "Sedan, bis 3", vip: "VIP Van, bis 6", boardNote: "Preise gelten pro Fahrzeug und Strecke ab Flughafen Antalya (AYT).", promise: null },
  pl: { from: "od", book: "Rezerwuj", finderLabel: "Masz już hotel?", finderPlaceholder: "Wpisz nazwę hotelu, np. Rixos", finderEmpty: "Nie ma na liście? Wybierz okolicę w formularzu.", finderAll: "Wszystkie hotele", barPrice: "Zobacz cenę", sedan: "Sedan, do 3 osób", vip: "VIP Van, do 6 osób", boardNote: "Ceny za cały pojazd w jedną stronę z lotniska Antalya (AYT).", promise: null },
  ru: { from: "от", book: "Заказать", finderLabel: "Уже выбрали отель?", finderPlaceholder: "Введите название отеля, напр. Rixos", finderEmpty: "Нет в списке? Выберите район в форме.", finderAll: "Все отели", barPrice: "Узнать цену", sedan: "Седан, до 3", vip: "VIP Van, до 6", boardNote: "Цена за весь автомобиль в одну сторону из аэропорта Антальи (AYT).", promise: null },
  nl: { from: "vanaf", book: "Boeken", finderLabel: "Hotel al geboekt?", finderPlaceholder: "Typ uw hotel, bijv. Rixos", finderEmpty: "Niet in de lijst? Kies uw regio in het formulier.", finderAll: "Alle hotels", barPrice: "Prijs bekijken", sedan: "Sedan, tot 3", vip: "VIP Van, tot 6", boardNote: "Prijzen gelden per voertuig, enkele reis, vanaf Antalya Airport (AYT).", promise: null }
};

const icons = {
  chat: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  plane: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 13.5 21 7.8c.9-.3 1.4.8.6 1.3L8.4 17l-3.1-1.5L2.5 13.5zM9 9.2 6.4 4.8l2-.6 5.1 3.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M3 20h18" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  cash: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/></svg>`,
  search: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m16 16 4.5 4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
};

function hotelFinder(language) {
  const ui = homeUi[language] || homeUi.en;
  const copy = hotelCopy[language] || hotelCopy.en;
  const list = hotels.map((hotel) => ({ n: hotel.name, a: hotel.area, u: (hotelCopy[language] ? hotelPath(hotel, language) : hotelPath(hotel, "en")), p: hotelRoute(hotel).prices["standard-sedan"] }));
  return `<div class="hotel-finder" data-hotel-finder>
            <label for="hotelFinderInput">${escapeHtml(ui.finderLabel)}</label>
            <div class="hotel-finder-field">
              ${icons.search}
              <input id="hotelFinderInput" type="search" autocomplete="off" placeholder="${escapeHtml(ui.finderPlaceholder)}" role="combobox" aria-expanded="false" aria-controls="hotelFinderList" aria-autocomplete="list">
            </div>
            <ul id="hotelFinderList" role="listbox" hidden></ul>
            <p class="hotel-finder-foot"><a href="${copy.hubPath}">${escapeHtml(ui.finderAll)} (${hotels.length})</a></p>
            <script type="application/json" id="hotelFinderData">${JSON.stringify({ empty: ui.finderEmpty, from: ui.from, items: list }).replace(/</g, "\\u003c")}</script>
          </div>`;
}

function fareBoard(language) {
  const ui = homeUi[language] || homeUi.en;
  const byId = new Map(catalog.routes.filter((r) => r.available && !r.quoteOnly).map((r) => [r.id, r]));
  const rows = fareRegions.map((region) => {
    const routes = region.ids.map((id) => byId.get(id)).filter(Boolean);
    if (!routes.length) return "";
    const minS = Math.min(...routes.map((r) => r.prices["standard-sedan"]));
    const minV = Math.min(...routes.map((r) => r.prices["vip-van"]));
    const km = routes.map((r) => r.distanceKm);
    const mins = routes.map((r) => r.durationMin);
    const range = (a, unit) => Math.min(...a) === Math.max(...a) ? `${Math.min(...a)} ${unit}` : `${Math.min(...a)}–${Math.max(...a)} ${unit}`;
    const uniform = new Set(routes.map((r) => r.prices["standard-sedan"])).size === 1;
    const lead = routes[0];
    const regionName = region.name[language] || region.name.en;
    return `<article class="fare-card">
          <div class="fare-media">
            <img src="${region.image}" alt="${escapeHtml(regionName)}" loading="lazy" width="720" height="420">
            <span class="fare-badge">${uniform ? "" : `${escapeHtml(ui.from)} `}€${minS}</span>
            <div class="fare-overlay">
              <h3>${escapeHtml(regionName)}</h3>
              <p>${range(km, language === "ru" ? "км" : "km")} · ${range(mins, language === "ru" ? "мин" : "min")}</p>
            </div>
          </div>
          <div class="fare-body">
            <div class="fare-prices">
              <div class="fare-price"><small>${escapeHtml(ui.sedan)}</small><strong>${uniform ? "" : `<span>${escapeHtml(ui.from)}</span> `}€${minS}</strong></div>
              <div class="fare-price"><small>${escapeHtml(ui.vip)}</small><strong>${uniform ? "" : `<span>${escapeHtml(ui.from)}</span> `}€${minV}</strong></div>
            </div>
            <nav class="fare-stops" aria-label="${escapeHtml(regionName)}">${routes.map((r) => {
            const href = routePath(r, language) || routePath(r, "en");
            const label = `${placeName(r.destination, language)}${uniform ? "" : ` €${r.prices["standard-sedan"]}`}`;
            return href ? `<a href="${href}">${escapeHtml(label)}</a>` : `<span>${escapeHtml(label)}</span>`;
          }).join("")}</nav>
            <button type="button" class="fare-book" data-route="${lead.id}">${escapeHtml(ui.book)}</button>
          </div>
        </article>`;
  }).join("\n        ");
  return `<div class="fare-grid" id="routeGrid" data-static-board>
        ${rows}
      </div>
      <p class="fare-note">${escapeHtml(ui.boardNote)}</p>`;
}

function mobileBar(language) {
  const ui = homeUi[language] || homeUi.en;
  return `<div class="mobile-bar" data-mobile-bar>
    <a class="mobile-bar-price" href="#booking">${escapeHtml(ui.barPrice)}</a>
    <a class="mobile-bar-wa" href="https://wa.me/${catalog.business.whatsapp}" target="_blank" rel="noopener">${icons.chat}<span>WhatsApp</span></a>
  </div>`;
}
// ---------------------------------------------------------------------------


// ---- Homepage trust sections ---------------------------------------------
const trustCopy = {
  en: {
    vehiclesTitle: "Your car, chosen by group size",
    vehiclesIntro: "Every transfer is private: the vehicle carries only your group, straight from the airport to your hotel.",
    pax: "passengers", bags: "suitcases", from: "from",
    sedanText: "For couples and small families with normal luggage.",
    vanText: "For families, groups, golf bags and extra luggage.",
    stepsTitle: "How your transfer works",
    steps: [["Choose route and car", "Pick your area or hotel, the date and the number of passengers."], ["Send your details", "Add your flight number and hotel. It takes about a minute."], ["Get confirmation on WhatsApp", "We confirm the pickup time and meeting point before your trip."], ["Meet your driver", "Your driver meets you at arrivals and takes you to the hotel."]],
    payTitle: "Pay after the ride",
    payText: "No card details and no prepayment. You see the full price before you book and pay the driver in cash, in euros, after the ride.",
    payPoints: ["Price fixed per vehicle", "No online card needed", "Free cancellation up to 24 hours before pickup"],
    faqTitle: "Questions before you book",
    faq: [["Is the transfer private?", "Yes. The vehicle is only for your group. There are no shared stops on the way."], ["What if my flight is delayed?", "Add your flight number to the booking. Your pickup is planned around the real arrival time."], ["How do I find my driver?", "We send the meeting point on WhatsApp before your trip. Your driver meets you at the arrivals exit."], ["How do I pay?", "You pay the driver in cash, in euros, after the ride. No online payment or card details are needed to book."], ["Can I change my booking?", "Yes. Send us a WhatsApp message with your booking reference and the new details."], ["Can I cancel for free?", "Yes. Cancellation is free up to 24 hours before your pickup time. Send us a WhatsApp message with your booking reference."]]
  },
  de: {
    vehiclesTitle: "Ihr Fahrzeug, passend zur Gruppengröße",
    vehiclesIntro: "Jeder Transfer ist privat: Das Fahrzeug fährt nur Ihre Gruppe, direkt vom Flughafen zum Hotel.",
    pax: "Personen", bags: "Koffer", from: "ab",
    sedanText: "Für Paare und kleine Familien mit normalem Gepäck.",
    vanText: "Für Familien, Gruppen, Golfbags und mehr Gepäck.",
    stepsTitle: "So funktioniert Ihr Transfer",
    steps: [["Strecke und Fahrzeug wählen", "Region oder Hotel, Datum und Anzahl der Personen auswählen."], ["Details senden", "Flugnummer und Hotel angeben. Das dauert etwa eine Minute."], ["Bestätigung per WhatsApp", "Wir bestätigen Abholzeit und Treffpunkt vor Ihrer Reise."], ["Fahrer treffen", "Ihr Fahrer empfängt Sie in der Ankunftshalle und bringt Sie zum Hotel."]],
    payTitle: "Bezahlung nach der Fahrt",
    payText: "Keine Kartendaten, keine Vorauszahlung. Sie sehen den vollen Preis vor der Buchung und zahlen nach der Fahrt bar in Euro beim Fahrer.",
    payPoints: ["Festpreis pro Fahrzeug", "Keine Online-Kartenzahlung", "Kostenlose Stornierung bis 24 Stunden vor Abholung"],
    faqTitle: "Fragen vor der Buchung",
    faq: [["Ist der Transfer privat?", "Ja. Das Fahrzeug fährt nur Ihre Gruppe, ohne Zwischenstopps für andere Gäste."], ["Was passiert bei Flugverspätung?", "Geben Sie Ihre Flugnummer an. Die Abholung richtet sich nach der tatsächlichen Ankunftszeit."], ["Wie finde ich meinen Fahrer?", "Den Treffpunkt senden wir vor der Reise per WhatsApp. Ihr Fahrer wartet am Ausgang der Ankunftshalle."], ["Wie bezahle ich?", "Sie zahlen nach der Fahrt bar in Euro beim Fahrer. Für die Buchung sind keine Online-Zahlung und keine Kartendaten nötig."], ["Kann ich meine Buchung ändern?", "Ja. Schicken Sie uns per WhatsApp Ihre Buchungsnummer und die neuen Angaben."], ["Kann ich kostenlos stornieren?", "Ja. Bis 24 Stunden vor der Abholzeit ist die Stornierung kostenlos. Schicken Sie uns Ihre Buchungsnummer per WhatsApp."]]
  },
  pl: {
    vehiclesTitle: "Samochód dobrany do liczby osób",
    vehiclesIntro: "Każdy transfer jest prywatny: pojazd wiezie tylko Twoją grupę, prosto z lotniska do hotelu.",
    pax: "osoby", bags: "walizki", from: "od",
    sedanText: "Dla par i małych rodzin ze zwykłym bagażem.",
    vanText: "Dla rodzin, grup, toreb golfowych i większego bagażu.",
    stepsTitle: "Jak działa transfer",
    steps: [["Wybierz trasę i auto", "Wybierz okolicę lub hotel, datę i liczbę osób."], ["Wyślij szczegóły", "Podaj numer lotu i hotel. To zajmuje około minuty."], ["Potwierdzenie przez WhatsApp", "Potwierdzamy godzinę odbioru i miejsce spotkania przed podróżą."], ["Spotkaj kierowcę", "Kierowca czeka w hali przylotów i zawozi Cię do hotelu."]],
    payTitle: "Płatność po przejeździe",
    payText: "Bez danych karty i bez przedpłaty. Pełną cenę widzisz przed rezerwacją, a po przejeździe płacisz kierowcy gotówką w euro.",
    payPoints: ["Stała cena za pojazd", "Bez płatności kartą online", "Bezpłatna anulacja do 24 godzin przed odbiorem"],
    faqTitle: "Pytania przed rezerwacją",
    faq: [["Czy transfer jest prywatny?", "Tak. Pojazd jest tylko dla Twojej grupy, bez przystanków dla innych pasażerów."], ["Co jeśli lot się opóźni?", "Podaj numer lotu w rezerwacji. Odbiór planujemy według faktycznej godziny przylotu."], ["Jak znajdę kierowcę?", "Miejsce spotkania wysyłamy przez WhatsApp przed podróżą. Kierowca czeka przy wyjściu z hali przylotów."], ["Jak zapłacić?", "Płacisz kierowcy gotówką w euro po przejeździe. Do rezerwacji nie potrzeba płatności online ani danych karty."], ["Czy mogę zmienić rezerwację?", "Tak. Wyślij nam na WhatsApp numer rezerwacji i nowe szczegóły."], ["Czy mogę anulować bezpłatnie?", "Tak. Anulacja jest bezpłatna do 24 godzin przed godziną odbioru. Wyślij nam numer rezerwacji przez WhatsApp."]]
  },
  ru: {
    vehiclesTitle: "Автомобиль под размер вашей группы",
    vehiclesIntro: "Каждый трансфер индивидуальный: в машине только ваша группа, прямо из аэропорта до отеля.",
    pax: "пассажира", bags: "чемодана", from: "от",
    sedanText: "Для пар и небольших семей с обычным багажом.",
    vanText: "Для семей, групп, гольф-сумок и большого багажа.",
    stepsTitle: "Как проходит трансфер",
    steps: [["Выберите маршрут и машину", "Укажите район или отель, дату и число пассажиров."], ["Отправьте данные", "Добавьте номер рейса и отель. Это займёт около минуты."], ["Подтверждение в WhatsApp", "Мы подтверждаем время и место встречи до поездки."], ["Встреча с водителем", "Водитель встречает вас в зоне прилёта и везёт в отель."]],
    payTitle: "Оплата после поездки",
    payText: "Без данных карты и без предоплаты. Вы видите полную цену до бронирования и платите водителю наличными в евро после поездки. Российские карты не нужны.",
    payPoints: ["Фиксированная цена за машину", "Наличными в евро водителю", "Бесплатная отмена за 24 часа до подачи"],
    faqTitle: "Вопросы перед бронированием",
    faq: [["Трансфер индивидуальный?", "Да. Машина только для вашей группы, без остановок для других пассажиров."], ["Что если рейс задержится?", "Укажите номер рейса. Встреча планируется на фактическое время прилёта."], ["Как найти водителя?", "Место встречи пришлём в WhatsApp до поездки. Водитель ждёт у выхода из зоны прилёта."], ["Как оплатить?", "Наличными в евро водителю после поездки. Для бронирования не нужны онлайн-оплата и банковская карта, поэтому российские карты не понадобятся."], ["Можно изменить бронирование?", "Да. Напишите нам в WhatsApp номер брони и новые данные."], ["Можно отменить бесплатно?", "Да. Отмена бесплатна за 24 часа до времени подачи. Напишите нам номер брони в WhatsApp."]]
  },
  nl: {
    vehiclesTitle: "Uw auto, gekozen op groepsgrootte",
    vehiclesIntro: "Elke transfer is privé: het voertuig rijdt alleen uw groep, direct van de luchthaven naar uw hotel.",
    pax: "personen", bags: "koffers", from: "vanaf",
    sedanText: "Voor stellen en kleine gezinnen met normale bagage.",
    vanText: "Voor gezinnen, groepen, golftassen en extra bagage.",
    stepsTitle: "Zo werkt uw transfer",
    steps: [["Kies route en auto", "Kies uw regio of hotel, de datum en het aantal personen."], ["Stuur uw gegevens", "Vul uw vluchtnummer en hotel in. Dat duurt ongeveer een minuut."], ["Bevestiging via WhatsApp", "We bevestigen ophaaltijd en ontmoetingspunt vóór uw reis."], ["Ontmoet uw chauffeur", "Uw chauffeur wacht bij de aankomsthal en brengt u naar het hotel."]],
    payTitle: "Betalen na de rit",
    payText: "Geen kaartgegevens en geen vooruitbetaling. U ziet de volledige prijs vooraf en betaalt de chauffeur na de rit contant in euro.",
    payPoints: ["Vaste prijs per voertuig", "Geen online kaartbetaling", "Gratis annuleren tot 24 uur voor ophalen"],
    faqTitle: "Vragen voor het boeken",
    faq: [["Is de transfer privé?", "Ja. Het voertuig is alleen voor uw groep, zonder tussenstops voor andere reizigers."], ["Wat als mijn vlucht vertraagd is?", "Vul uw vluchtnummer in. Het ophalen wordt afgestemd op de werkelijke aankomsttijd."], ["Hoe vind ik mijn chauffeur?", "Het ontmoetingspunt sturen we vóór de reis via WhatsApp. Uw chauffeur wacht bij de uitgang van de aankomsthal."], ["Hoe betaal ik?", "U betaalt de chauffeur na de rit contant in euro. Voor het boeken zijn geen online betaling of kaartgegevens nodig."], ["Kan ik mijn boeking wijzigen?", "Ja. Stuur ons via WhatsApp uw boekingsnummer en de nieuwe gegevens."], ["Kan ik gratis annuleren?", "Ja. Annuleren is gratis tot 24 uur voor de ophaaltijd. Stuur ons uw boekingsnummer via WhatsApp."]]
  }
};

const extraIcons = {
  user: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M5 20c.8-3.6 3.6-5.4 7-5.4s6.2 1.8 7 5.4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  bag: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="7" width="14" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 7V4.5h6V7M9 20v1M15 20v1" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
};

function vehiclesSection(language) {
  const t = trustCopy[language] || trustCopy.en;
  const prices = (id) => Math.min(...catalog.routes.filter((r) => r.available && !r.quoteOnly && r.prices?.[id]).map((r) => r.prices[id]));
  const cards = catalog.vehicles.map((v) => `<article class="fleet-card">
          <img src="${escapeHtml(v.image)}" alt="${escapeHtml(v.imageAlt || v.name)}" loading="lazy" width="640" height="420">
          <div class="fleet-body">
            <div class="fleet-top"><h3>${escapeHtml(v.name)}</h3><p class="fleet-price"><span>${escapeHtml(t.from)}</span> €${prices(v.id)}</p></div>
            <p>${escapeHtml(v.id === "vip-van" ? t.vanText : t.sedanText)}</p>
            <ul class="fleet-specs"><li>${extraIcons.user}${v.passengers} ${escapeHtml(t.pax)}</li><li>${extraIcons.bag}${v.luggage} ${escapeHtml(t.bags)}</li></ul>
          </div>
        </article>`).join("\n        ");
  return `<section class="vehicles-section" aria-labelledby="vehiclesTitle">
      <div class="shell">
        <div class="section-head compact"><div><h2 id="vehiclesTitle">${escapeHtml(t.vehiclesTitle)}</h2></div><p class="section-copy">${escapeHtml(t.vehiclesIntro)}</p></div>
        <div class="fleet-grid">
        ${cards}
        </div>
      </div>
    </section>`;
}

function howItWorksSection(language) {
  const t = trustCopy[language] || trustCopy.en;
  return `<section class="how-section" aria-labelledby="howTitle">
      <div class="shell how-grid">
        <div>
          <h2 id="howTitle">${escapeHtml(t.stepsTitle)}</h2>
          <ol class="how-steps">
            ${t.steps.map(([title, text]) => `<li><h3>${escapeHtml(title)}</h3><p>${escapeHtml(text)}</p></li>`).join("\n            ")}
          </ol>
        </div>
        <aside class="pay-card">
          <span class="pay-icon">${icons.cash}</span>
          <h3>${escapeHtml(t.payTitle)}</h3>
          <p>${escapeHtml(t.payText)}</p>
          <ul>${t.payPoints.map((p) => `<li>${extraIcons.check}${escapeHtml(p)}</li>`).join("")}</ul>
          <a class="pay-cta" href="#booking">${escapeHtml((homeUi[language] || homeUi.en).barPrice)}</a>
        </aside>
      </div>
    </section>`;
}

const faqAside = {
  en: ["Short answers about the pickup, payment and changes. Is your question not here? Ask us on WhatsApp before you book.", "Ask on WhatsApp"],
  de: ["Kurze Antworten zu Abholung, Bezahlung und Änderungen. Ihre Frage ist nicht dabei? Fragen Sie uns vor der Buchung per WhatsApp.", "Per WhatsApp fragen"],
  pl: ["Krótkie odpowiedzi o odbiorze, płatności i zmianach. Nie ma tu Twojego pytania? Zapytaj nas na WhatsApp przed rezerwacją.", "Zapytaj na WhatsApp"],
  ru: ["Коротко о встрече, оплате и изменениях. Не нашли свой вопрос? Напишите нам в WhatsApp до бронирования.", "Спросить в WhatsApp"],
  nl: ["Korte antwoorden over ophalen, betalen en wijzigen. Staat uw vraag er niet bij? Vraag het ons via WhatsApp voordat u boekt.", "Vraag via WhatsApp"]
};

function homeFaqSection(language) {
  const t = trustCopy[language] || trustCopy.en;
  return `<section class="home-faq" aria-labelledby="homeFaqTitle">
      <div class="shell home-faq-grid">
        <div class="home-faq-intro">
          <h2 id="homeFaqTitle">${escapeHtml(t.faqTitle)}</h2>
          <p>${escapeHtml(faqAside[language] ? faqAside[language][0] : faqAside.en[0])}</p>
          <a class="faq-wa" href="https://wa.me/${catalog.business.whatsapp}" target="_blank" rel="noopener">${icons.chat}<span>${escapeHtml(faqAside[language] ? faqAside[language][1] : faqAside.en[1])}</span></a>
        </div>
        <div class="home-faq-list">
          ${t.faq.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("\n          ")}
        </div>
      </div>
    </section>`;
}

function homeFaqSchema(language) {
  const t = trustCopy[language] || trustCopy.en;
  return JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: t.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
}
// ---------------------------------------------------------------------------


// ---- Russian guides (/ru/gid/) --------------------------------------------
const ruGuideHub = "/ru/gid/";
const ruGuides = [
  {
    slug: "kak-dobratsya-iz-aeroporta-antalii-v-kemer",
    route: "kemer", image: "/assets/routes/kemer.jpg",
    stops: ["beldibi", "goynuk", "kemer", "kiris", "camyuva", "tekirova"],
    title: "Как добраться из аэропорта Анталии в Кемер",
    lead: "Кемер находится к западу от Антальи, между горами Тавр и морем. От аэропорта до центра Кемера около 58 км, на машине это примерно час. Дорога идёт по прибрежной трассе D400 и проходит через тоннели.",
    area: "Кемерский район растянут вдоль побережья: сначала Бельдиби и Гёйнюк, затем центр Кемера, Кириш, Чамьюва и Текирова. Чем дальше отель на запад, тем дольше дорога, поэтому при бронировании указывайте точное название отеля.",
    tips: ["Тоннели на трассе D400 делают дорогу в Кемер быстрой, но летом днём на въезде в Анталью бывают пробки.", "Для Текировы и Чамьювы закладывайте больше времени на обратную дорогу в аэропорт."]
  },
  {
    slug: "kak-dobratsya-iz-aeroporta-antalii-v-belek",
    route: "belek", image: "/assets/routes/belek-kadriye.jpg",
    stops: ["belek", "kadriye"],
    title: "Как добраться из аэропорта Анталии в Белек",
    lead: "Белек — ближайший к аэропорту крупный курорт с большими отелями и гольф-полями. До Белека и Кадрие около 30–33 км, дорога занимает примерно 35 минут.",
    area: "Отели Белека и Кадрие стоят вдоль длинного пляжа, а в Кадрие находится парк The Land of Legends. Многие отели расположены далеко от главной дороги, поэтому точное название отеля помогает водителю подъехать прямо ко входу.",
    tips: ["Если везёте гольф-сумки или много багажа, выбирайте VIP Van.", "Белек близко к аэропорту, поэтому обратный трансфер можно заказывать позже, чем из Кемера или Аланьи."]
  },
  {
    slug: "kak-dobratsya-iz-aeroporta-antalii-v-side",
    route: "side", image: "/assets/routes/side-manavgat.jpg",
    stops: ["side", "manavgat", "kumkoy", "colakli", "evrenseki"],
    title: "Как добраться из аэропорта Анталии в Сиде",
    lead: "Сиде лежит к востоку от Антальи, рядом с античным городом Сиде и Манавгатом. От аэропорта до Сиде около 65 км, дорога занимает примерно час.",
    area: "Отели этого района находятся в Кумкёе, Эвренсеки, Чолаклы, Титренгёле и в самом Сиде. Западные районы ближе к аэропорту, поэтому трансфер туда дешевле.",
    tips: ["Укажите, в какой части Сиде ваш отель: от этого зависят цена и время в пути.", "Для семей с детскими креслами и колясками удобнее VIP Van."]
  },
  {
    slug: "kak-dobratsya-iz-aeroporta-antalii-v-alanyu",
    route: "alanya", image: "/assets/routes/alanya.jpg",
    stops: ["okurcalar", "avsallar", "turkler", "konakli", "alanya", "mahmutlar"],
    title: "Как добраться из аэропорта Анталии в Аланью",
    lead: "Аланья — самый дальний крупный курорт побережья. От аэропорта Анталии до центра Аланьи около 125 км, дорога занимает примерно два часа.",
    area: "По пути находятся Окурджалар, Авсаллар, Тюрклер и Конаклы, а за центром Аланьи — Махмутлар. Ближние посёлки дешевле и быстрее, Махмутлар — самая дальняя точка маршрута. В Аланью также летают через аэропорт Газипаша, но рейсов туда меньше, чем в Анталью.",
    tips: ["Дорога длинная, поэтому в машине с детьми особенно важны детские кресла — укажите их в заявке.", "На обратный трансфер из Аланьи закладывайте больше времени, чем из Белека или Лары."]
  },
  {
    slug: "kak-dobratsya-iz-aeroporta-antalii-v-laru",
    route: "lara", image: "/assets/routes/lara-kundu.jpg",
    stops: ["lara", "kundu", "oldtown", "konyaalti"],
    title: "Как добраться из аэропорта Анталии в Лару и Кунду",
    lead: "Лара и Кунду ближе всего к аэропорту: до отелей на пляже Лара около 14–16 км, это 20–25 минут. Отсюда же быстро добраться до центра Анталии, Калеичи и Коньяалты.",
    area: "На пляже Лара и в Кунду стоят большие отели, многие — недалеко друг от друга. Калеичи — старый город в центре Анталии, Коньяалты — городской пляж на западе.",
    tips: ["Короткая дорога удобна для ночных прилётов: через полчаса вы уже в отеле.", "В старом городе Калеичи узкие улицы, поэтому водитель может высадить вас у ближайшего удобного места."]
  },
  {
    slug: "transfer-iz-aeroporta-antalii-na-novyy-god",
    route: null, image: "/assets/ayt-ride-transfer.jpg",
    stops: ["lara", "belek", "kemer", "side", "alanya"],
    title: "Трансфер из аэропорта Анталии на новогодние праздники",
    lead: "На новогодние праздники в Анталию прилетает много туристов, и машины на популярные даты заканчиваются раньше обычного. Лучше заказать трансфер заранее, сразу после покупки билетов.",
    area: "Зимой большинство гостей едут в отели Лары, Белека, Кемера, Сиде и Аланьи. Цена трансфера фиксирована за автомобиль и не зависит от праздников.",
    tips: ["Укажите номер рейса: при задержке встреча переносится на фактическое время прилёта.", "Ночные и ранние рейсы — обычное дело в праздники; водитель встретит вас в любое время.", "Бесплатная отмена возможна за 24 часа до подачи машины."]
  }
];

function ruGuideUrl(g) { return `${ruGuideHub}${g.slug}/`; }

function ruGuideFaq(g, routes) {
  const main = routes.at(0);
  const faq = [];
  if (g.route) {
    faq.push([`Сколько ехать из аэропорта Анталии в ${placeName(main.destination.split(" / ")[0], "ru", 1)}?`, `Обычно около ${main.durationMin} минут, примерно ${main.distanceKm} км. Время зависит от трафика и расположения отеля.`]);
    faq.push([`Сколько стоит трансфер?`, `Частный трансфер AYT Ride стоит от €${Math.min(...routes.map((r) => r.prices["standard-sedan"]))} за седан и от €${Math.min(...routes.map((r) => r.prices["vip-van"]))} за VIP Van. Цена указана за весь автомобиль, а не за человека.`]);
  }
  faq.push(["Нужно ли платить заранее?", "Нет. Вы платите водителю наличными в евро после поездки. Предоплата и банковская карта не нужны."]);
  faq.push(["Как найти водителя в аэропорту?", "Место встречи мы присылаем в WhatsApp до поездки. Водитель встречает вас у выхода из зоны прилёта."]);
  faq.push(["Можно ли отменить трансфер?", "Да, бесплатно за 24 часа до времени подачи машины."]);
  return faq;
}

function ruGuidePage(g) {
  const byId = (id) => catalog.routes.find((r) => r.id === id && r.available && !r.quoteOnly);
  const routes = g.stops.map(byId).filter(Boolean);
  const main = g.route ? byId(g.route) : null;
  const url = `${catalog.baseUrl}${ruGuideUrl(g)}`;
  const faq = ruGuideFaq(g, routes);
  const minS = Math.min(...routes.map((r) => r.prices["standard-sedan"]));
  const description = main
    ? `${g.lead.split(". ")[1] || g.lead} Частный трансфер от €${minS} за автомобиль, оплата после поездки.`
    : `${g.lead.split(". ")[0]}. Частный трансфер по фиксированной цене от €${minS}, оплата после поездки, бесплатная отмена за 24 часа.`;
  const schema = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: g.title, inLanguage: "ru", url, image: `${catalog.baseUrl}${g.image}`, dateModified: "2026-12-12", publisher: { "@type": "Organization", name: "AYT Ride", url: catalog.baseUrl } },
    { "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "AYT Ride", item: `${catalog.baseUrl}/ru/` },
      { "@type": "ListItem", position: 2, name: "Гид по трансферам", item: `${catalog.baseUrl}${ruGuideHub}` },
      { "@type": "ListItem", position: 3, name: g.title, item: url } ] },
    { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  ] });
  const rows = routes.map((r) => `<tr><td>${routePath(r, "ru") ? `<a href="${routePath(r, "ru")}">${escapeHtml(placeName(r.destination, "ru"))}</a>` : escapeHtml(placeName(r.destination, "ru"))}</td><td>${r.distanceKm} км</td><td>~${r.durationMin} мин</td><td>€${r.prices["standard-sedan"]}</td><td>€${r.prices["vip-van"]}</td></tr>`).join("");
  const others = ruGuides.filter((x) => x.slug !== g.slug).map((x) => `<a href="${ruGuideUrl(x)}">${escapeHtml(x.title)}</a>`).join("");
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(g.title)} — цена и время | AYT Ride</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
  <meta property="og:title" content="${escapeHtml(g.title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="ru_RU">
  <meta property="og:image" content="${catalog.baseUrl}${g.image}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="ru" href="${url}">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
  <script type="application/ld+json">${schema}</script>
</head>
<body${main ? ` data-route-id="${main.id}"` : ""}>
${header("ru")}
  <main>
    <section class="page-hero route-hero">
      <div class="shell route-hero-grid">
        <div class="route-hero-copy">
          <p class="eyebrow">Гид по трансферам</p>
          <h1>${escapeHtml(g.title)}</h1>
          <p>${escapeHtml(g.lead)}</p>
        </div>
        ${bookingForm("ru", main ? main.id : undefined)}
      </div>
    </section>
    <section class="article-wrap">
      <article class="article route-article">
        <h2>Цены и время в пути</h2>
        <p>Цены частного трансфера AYT Ride из аэропорта Анталии (AYT), в одну сторону, за весь автомобиль.</p>
        <div class="table-wrap"><table><thead><tr><th>Куда</th><th>Расстояние</th><th>Время</th><th>Седан (до 3)</th><th>VIP Van (до 6)</th></tr></thead><tbody>${rows}</tbody></table></div>
        <h2>${main ? "Где находятся отели" : "Куда едут гости зимой"}</h2>
        <p>${escapeHtml(g.area)}</p>
        <h2>Как можно добраться</h2>
        <ul>
          <li><strong>Частный трансфер.</strong> Машина только для вашей группы, едет сразу в ваш отель. Цена известна заранее и не меняется в пробке.</li>
          <li><strong>Групповой трансфер туроператора.</strong> Обычно входит в пакетный тур. Автобус развозит туристов по нескольким отелям, поэтому дорога занимает дольше.</li>
          <li><strong>Такси в аэропорту.</strong> Едет по счётчику, итоговая сумма зависит от тарифа и дорожной ситуации.</li>
          <li><strong>Общественный транспорт.</strong> Самый дешёвый вариант, но обычно с пересадкой в городе. С чемоданами и детьми это неудобно.</li>
        </ul>
        <h2>Как проходит встреча</h2>
        <p>Вы оставляете заявку с номером рейса и названием отеля. Мы подтверждаем время и место встречи в WhatsApp. Водитель встречает вас у выхода из зоны прилёта и везёт прямо в отель. Оплата наличными в евро после поездки.</p>
        <h2>Советы</h2>
        <ul>${g.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
        <h2>Частые вопросы</h2>
        <div class="faq-grid single">${faq.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}</div>
        <div class="adjacent-links">${main ? `<a href="${routePath(main, "ru")}">Трансфер в ${escapeHtml(placeName(main.destination, "ru", 1))}</a>` : ""}<a href="${hotelCopy.ru.hubPath}">Трансфер в ваш отель</a></div>
        <h2>Другие статьи</h2>
        <div class="adjacent-links">${others}</div>
      </article>
    </section>
  </main>
${footer("ru")}
  ${mobileBar("ru")}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function ruGuideHubPage() {
  const url = `${catalog.baseUrl}${ruGuideHub}`;
  const cards = ruGuides.map((g) => `<a class="post-card" href="${ruGuideUrl(g)}"><span class="post-card-media"><img src="${g.image}" alt="" loading="lazy"></span><span class="post-card-body"><span class="post-kicker">Гид</span><strong>${escapeHtml(g.title)}</strong><small>${escapeHtml(g.lead.split(". ")[0])}.</small><span class="post-meta">Читать <b aria-hidden="true">→</b></span></span></a>`).join("");
  return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Гид: как добраться из аэропорта Анталии до отеля | AYT Ride</title>
  <meta name="description" content="Как добраться из аэропорта Анталии в Кемер, Белек, Сиде, Аланью и Лару: расстояние, время в пути, цены трансфера и советы.">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="ru" href="${url}">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
</head>
<body>
${header("ru")}
  <main>
    <section class="page-hero"><div class="shell"><p class="eyebrow">AYT Ride</p><h1>Как добраться из аэропорта Анталии до отеля</h1><p>Расстояние, время в пути и цены трансфера по курортам Анталии.</p></div></section>
    <section class="blog-preview"><div class="shell"><div class="post-grid">${cards}</div></div></section>
  </main>
${footer("ru")}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}
// ---------------------------------------------------------------------------


// ---- German winter guide ---------------------------------------------------
const deWinterPath = "/de/ratgeber/ueberwintern-alanya-side-transfer-flughafen-antalya/";
function deWinterPage() {
  const byId = (id) => catalog.routes.find((r) => r.id === id && r.available && !r.quoteOnly);
  const routes = ["side", "kumkoy", "manavgat", "okurcalar", "avsallar", "konakli", "alanya", "mahmutlar"].map(byId).filter(Boolean);
  const url = `${catalog.baseUrl}${deWinterPath}`;
  const title = "Überwintern in Alanya und Side: Transfer vom Flughafen Antalya";
  const description = "Langzeiturlaub im Winter in Alanya oder Side: Entfernung, Fahrzeit und Festpreise für den Privattransfer vom Flughafen Antalya, mit Tipps für viel Gepäck.";
  const faq = [
    ["Wie viel Gepäck passt in das Fahrzeug?", "Der Standard Sedan nimmt bis zu 3 Koffer mit, der VIP Van bis zu 6. Für einen Langzeitaufenthalt mit mehr Gepäck ist der VIP Van die bessere Wahl."],
    ["Kann ich die Rückfahrt Monate im Voraus buchen?", "Ja. Sie können Hin- und Rückfahrt in einer Anfrage senden. Den Abholzeitpunkt bestätigen wir vor der Rückreise noch einmal per WhatsApp."],
    ["Wie wird bezahlt?", "Bar in Euro beim Fahrer nach der Fahrt. Eine Vorauszahlung oder Kartendaten sind nicht nötig."],
    ["Kann ich kostenlos stornieren?", "Ja, bis 24 Stunden vor der Abholzeit."]
  ];
  const schema = JSON.stringify({ "@context": "https://schema.org", "@graph": [
    { "@type": "Article", headline: title, inLanguage: "de", url, image: `${catalog.baseUrl}/assets/routes/alanya.jpg`, dateModified: "2026-12-12", publisher: { "@type": "Organization", name: "AYT Ride", url: catalog.baseUrl } },
    { "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
  ] });
  const rows = routes.map((r) => `<tr><td>${routePath(r, "de") ? `<a href="${routePath(r, "de")}">${escapeHtml(r.destination)}</a>` : escapeHtml(r.destination)}</td><td>${r.distanceKm} km</td><td>ca. ${r.durationMin} Min.</td><td>${r.prices["standard-sedan"]} €</td><td>${r.prices["vip-van"]} €</td></tr>`).join("");
  return `<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Überwintern in Alanya & Side: Transfer ab Flughafen Antalya | AYT Ride</title>
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
  <meta property="og:title" content="${escapeHtml(title)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="de_DE">
  <meta property="og:image" content="${catalog.baseUrl}/assets/routes/alanya.jpg">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="de" href="${url}">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
  <script type="application/ld+json">${schema}</script>
</head>
<body data-route-id="alanya">
${header("de")}
  <main>
    <section class="page-hero route-hero">
      <div class="shell route-hero-grid">
        <div class="route-hero-copy">
          <p class="eyebrow">Ratgeber</p>
          <h1>${escapeHtml(title)}</h1>
          <p>Viele Gäste verbringen den Winter mehrere Wochen oder Monate an der Türkischen Riviera, besonders in Alanya und Side. Für die Anreise mit viel Gepäck ist ein privater Transfer direkt vom Flughafen Antalya zur Unterkunft die bequemste Lösung.</p>
        </div>
        ${bookingForm("de", "alanya")}
      </div>
    </section>
    <section class="article-wrap">
      <article class="article route-article">
        <h2>Entfernung, Fahrzeit und Preise</h2>
        <p>Festpreise für den Privattransfer vom Flughafen Antalya (AYT), einfache Strecke, pro Fahrzeug.</p>
        <div class="table-wrap"><table><thead><tr><th>Ziel</th><th>Entfernung</th><th>Fahrzeit</th><th>Sedan (bis 3)</th><th>VIP Van (bis 6)</th></tr></thead><tbody>${rows}</tbody></table></div>
        <h2>Worauf Sie bei einem langen Aufenthalt achten sollten</h2>
        <ul>
          <li><strong>Gepäck:</strong> Wer mehrere Wochen bleibt, reist oft mit zwei oder mehr Koffern pro Person. Wählen Sie dann den VIP Van.</li>
          <li><strong>Genaue Adresse:</strong> Bei Ferienwohnungen und Residenzen geben Sie bitte Straße und Hausname an, damit der Fahrer direkt vorfährt.</li>
          <li><strong>Rückfahrt gleich mitbuchen:</strong> Hin- und Rückfahrt lassen sich in einer Anfrage senden. Vor der Abreise bestätigen wir die Zeit noch einmal per WhatsApp.</li>
          <li><strong>Späte Ankunft:</strong> Mit Ihrer Flugnummer wird die Abholung an die tatsächliche Landezeit angepasst.</li>
        </ul>
        <h2>So läuft der Transfer ab</h2>
        <p>Sie senden die Anfrage mit Flugnummer und Unterkunft. Wir bestätigen Abholzeit und Treffpunkt per WhatsApp. Der Fahrer empfängt Sie am Ausgang der Ankunftshalle und bringt Sie direkt zur Unterkunft. Bezahlt wird bar in Euro nach der Fahrt.</p>
        <h2>Häufige Fragen</h2>
        <div class="faq-grid single">${faq.map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}</div>
        <div class="adjacent-links"><a href="/de/ratgeber/flughafen-antalya-alanya-entfernung-fahrzeit/">Ratgeber Alanya</a><a href="/de/ratgeber/flughafen-antalya-side-entfernung-fahrzeit/">Ratgeber Side</a><a href="/de/flughafen-antalya-transfer-preise/">Alle Transferpreise</a></div>
      </article>
    </section>
  </main>
${footer("de")}
  ${mobileBar("de")}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}
// ---------------------------------------------------------------------------

function homePage(language) {
  const l = languages[language];
  const canonical = `${catalog.baseUrl}${l.homePath}`;
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(l.homeTitle)}</title>
  <meta name="description" content="${escapeHtml(l.homeDescription)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
  <meta name="msvalidate.01" content="74D22047F6F7B46127E80DF4A0EC4878">
  <meta name="trustpilot-one-time-domain-verification-id" content="c7aa8e94-a0d6-4277-a873-e1ba899403a6">
  <meta property="og:title" content="${escapeHtml(l.homeTitle)}">
  <meta property="og:description" content="${escapeHtml(l.homeDescription)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${l.locale}">
  <meta property="og:image" content="${catalog.baseUrl}/assets/ayt-ride-transfer.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${canonical}">
  ${altHomeTags(language)}
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
  <script type="application/ld+json">${homeSchema(language)}</script>
  <script type="application/ld+json">${homeFaqSchema(language)}</script>
</head>
<body class="home-page">
${header(language)}
  <main>
    <section class="hero">
      <div class="shell hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${l.eyebrow}</p>
          <h1 class="hero-title">${heroTitleMarkup(l.h1)}</h1>
          <p class="lead">${l.lead}</p>
          <div class="trust-strip" aria-label="Service highlights">
            ${l.trust.map((item) => `<span>${item}</span>`).join("")}
          </div>
          ${hotelFinder(language)}
        </div>
        ${bookingForm(language)}
      </div>
    </section>

    <section class="routes-section" id="routes">
      <div class="shell">
        <div class="section-head route-head">
          <div>
            <p class="mini-label">${l.routesEyebrow}</p>
            <h2>${l.routesTitle}</h2>
          </div>
          <p class="section-copy">${l.routesCopy}</p>
        </div>
        ${fareBoard(language)}
      </div>
    </section>

    ${vehiclesSection(language)}

    ${howItWorksSection(language)}

    ${homeFaqSection(language)}

    <section class="blog-preview">
      <div class="shell">
        <div class="section-head compact">
          <div><p class="mini-label">${language === "ru" ? "Гид по трансферам" : language === "de" ? "Ratgeber" : "Travel guides"}</p><h2>${l.articlesTitle}</h2></div>
          <a class="section-link" href="${language === "ru" ? ruGuideHub : language === "de" ? "/de/ratgeber/" : "/blog/"}">${l.viewBlog}</a>
        </div>
        <div class="post-grid" id="homeBlogPreview">
          ${language === "de" ? [["/de/ratgeber/flughafen-antalya-side-entfernung-fahrzeit/","/assets/routes/side-manavgat.jpg","Flughafen Antalya nach Side: Entfernung & Fahrzeit","Rund 65 km und etwa 60 Minuten. Mit Tipps für Kumköy, Evrenseki und Çolaklı."],["/de/ratgeber/flughafen-antalya-alanya-entfernung-fahrzeit/","/assets/routes/alanya.jpg","Flughafen Antalya nach Alanya: Entfernung & Fahrzeit","Rund 125 km und etwa zwei Stunden, mit Hotelzonen von Okurcalar bis Mahmutlar."],["/de/ratgeber/flughafen-antalya-belek-entfernung-fahrzeit/","/assets/routes/belek-kadriye.jpg","Flughafen Antalya nach Belek: Entfernung & Fahrzeit","Belek und Kadriye in rund 35 Minuten, mit Hinweisen zu Golfgepäck."]].map(([href, img, title, text]) => `<a class="post-card" href="${href}"><span class="post-card-media"><img src="${img}" alt="" loading="lazy"></span><span class="post-card-body"><span class="post-kicker">Ratgeber</span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(text)}</small><span class="post-meta">Weiterlesen <b aria-hidden="true">→</b></span></span></a>`).join("") : language === "ru" ? ruGuides.slice(0, 3).map((g) => `<a class="post-card" href="${ruGuideUrl(g)}"><span class="post-card-media"><img src="${g.image}" alt="" loading="lazy"></span><span class="post-card-body"><span class="post-kicker">Гид</span><strong>${escapeHtml(g.title)}</strong><small>${escapeHtml(g.lead.split(". ")[0])}.</small><span class="post-meta">Читать <b aria-hidden="true">→</b></span></span></a>`).join("") : defaultBlogPosts.slice(0, 3).map((post) => blogCard(post)).join("")}
        </div>
      </div>
    </section>
  </main>
${footer(language)}
  ${mobileBar(language)}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function staticRouteCards(language) {
  return commercialRoutes.filter((route) => route.available && !route.quoteOnly).map((route) => {
    const sedan = route.prices["standard-sedan"];
    const vip = route.prices["vip-van"];
    const guide = routePath(route, language) || routePath(route, "en") || "";
    return `<article class="route-card">
      <button type="button" data-route="${route.id}" aria-label="Select ${escapeHtml(route.destination)}">
        <span class="route-thumb"><img src="${escapeHtml(route.image || "/assets/ayt-ride-transfer.jpg")}" alt="${escapeHtml(route.imageAlt || route.destination)}" loading="lazy"></span>
        <span class="route-card-top"><span class="route-code">AYT</span><span class="route-price">From €${sedan}</span></span>
        <strong>${escapeHtml(route.destination)}</strong>
        <span class="route-fares"><span><small>Standard Sedan</small><b>€${sedan}</b></span><span><small>VIP Van</small><b>€${vip}</b></span></span>
        <span class="route-stats"><small>${route.distanceKm} km</small><small>${route.durationMin} min</small></span>
        <span class="route-card-action">${escapeHtml(languages[language].selectRoute)}</span>
      </button>${guide ? `
      <a href="${guide}">${escapeHtml(languages[language].routeGuide)}</a>` : ""}
    </article>`;
  }).join("");
}

function routeSchema(route, language) {
  const page = route.content[language];
  const url = `${catalog.baseUrl}${routePath(route, language)}`;
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AYT Ride", item: catalog.baseUrl },
          { "@type": "ListItem", position: 2, name: page.h1, item: url }
        ]
      },
      {
        "@type": "Service",
        name: page.h1,
        url,
        serviceType: "Private airport transfer",
        provider: {
          "@type": "Organization",
          name: "AYT Ride",
          url: catalog.baseUrl,
          email: catalog.business.bookingEmail,
          telephone: `+${catalog.business.whatsapp}`
        },
        areaServed: [route.origin, route.destination],
        offers: Object.entries(route.prices).map(([vehicleId, price]) => ({
          "@type": "Offer",
          name: `${catalog.vehicles.find((item) => item.id === vehicleId)?.name || vehicleId} ${route.destination}`,
          priceCurrency: catalog.currency,
          price,
          availability: "https://schema.org/InStock"
        }))
      }
    ]
  }, null, 2);
}

function adjacentRoutes(route, language) {
  return commercialRoutes
    .filter((item) => item.id !== route.id && item.slugs?.[language] && item.content?.[language])
    .slice(0, 4)
    .map((item) => `<a href="${routePath(item, language)}">${escapeHtml(item.content[language].h1)}</a>`)
    .join("");
}

function routeArticleCopy(language) {
  const content = {
    en: {
      pickupH: "Airport pickup and meeting point",
      pickupP: "After the request is sent, AYT Ride confirms the exact meeting point by WhatsApp. Add the flight number so the pickup can be planned around the arrival time.",
      localH: "Route-specific notes",
      capacityH: "Vehicle and luggage capacity",
      capacityP: "Standard Sedan fits up to 3 passengers and 3 suitcases. VIP Van fits up to 6 passengers and 6 suitcases, and is the better option for golf bags or larger families.",
      paymentH: "Child seats, return trips and payment",
      paymentP: "Child seats can be requested in the booking form. Return transfers can be added before booking. Payment is made after the ride unless another arrangement is confirmed.",
      changesH: "Changes and cancellation",
      changesP: "Send changes by WhatsApp as early as possible. AYT Ride confirms whether the vehicle and pickup time can be adjusted.",
      faqH: "FAQ",
      nearbyH: "Nearby useful routes"
    },
    de: {
      pickupH: "Abholung am Flughafen und Treffpunkt",
      pickupP: "Nach dem Absenden der Anfrage bestätigt AYT Ride den genauen Treffpunkt per WhatsApp. Die Flugnummer hilft, die Abholung zur Ankunftszeit zu planen.",
      localH: "Hinweise zur Route",
      capacityH: "Fahrzeug und Gepäck",
      capacityP: "Standard Sedan passt für bis zu 3 Personen und 3 Koffer. VIP Van passt für bis zu 6 Personen und 6 Koffer und ist besser für Golfgepäck oder Familien.",
      paymentH: "Kindersitze, Rückfahrt und Zahlung",
      paymentP: "Kindersitze können im Formular angefragt werden. Rückfahrten lassen sich vor der Buchung hinzufügen. Die Zahlung erfolgt nach der Fahrt, sofern nichts anderes bestätigt wurde.",
      changesH: "Änderungen und Stornierung",
      changesP: "Senden Sie Änderungen möglichst früh per WhatsApp. AYT Ride bestätigt, ob Fahrzeug und Abholzeit angepasst werden können.",
      faqH: "FAQ",
      nearbyH: "Weitere passende Routen"
    },
    pl: {
      pickupH: "Odbiór z lotniska i miejsce spotkania",
      pickupP: "Po wysłaniu zapytania AYT Ride potwierdza dokładne miejsce spotkania przez WhatsApp. Numer lotu pomaga zaplanować odbiór po przylocie.",
      localH: "Informacje o trasie",
      capacityH: "Pojazd i bagaż",
      capacityP: "Standard Sedan mieści do 3 pasażerów i 3 walizek. VIP Van mieści do 6 pasażerów i 6 walizek, dlatego lepiej pasuje dla rodzin, grup i bagażu golfowego.",
      paymentH: "Foteliki, transfer powrotny i płatność",
      paymentP: "Foteliki można zaznaczyć w formularzu. Transfer powrotny można dodać przed rezerwacją. Płatność odbywa się po przejeździe, chyba że ustalono inaczej.",
      changesH: "Zmiany i anulowanie",
      changesP: "Zmiany wyślij przez WhatsApp jak najwcześniej. AYT Ride potwierdzi, czy pojazd i godzina odbioru mogą zostać zmienione.",
      faqH: "FAQ",
      nearbyH: "Podobne trasy"
    },
    ru: {
      pickupH: "Встреча в аэропорту и точка посадки",
      pickupP: "После отправки заявки AYT Ride подтверждает точное место встречи в WhatsApp. Номер рейса помогает спланировать встречу по времени прилета.",
      localH: "Особенности маршрута",
      capacityH: "Автомобиль и багаж",
      capacityP: "Standard Sedan подходит до 3 пассажиров и 3 чемоданов. VIP Van подходит до 6 пассажиров и 6 чемоданов, а также удобнее для семей, групп и гольф-багажа.",
      paymentH: "Детские кресла, обратный трансфер и оплата",
      paymentP: "Детские кресла можно указать в форме. Обратный трансфер можно добавить до заявки. Оплата производится после поездки, если не подтверждено другое.",
      changesH: "Изменения и отмена",
      changesP: "Отправляйте изменения в WhatsApp как можно раньше. AYT Ride подтвердит, можно ли изменить автомобиль и время встречи.",
      faqH: "FAQ",
      nearbyH: "Другие полезные маршруты"
    },
    nl: {
      pickupH: "Ophalen op de luchthaven en ontmoetingspunt",
      pickupP: "Na de aanvraag bevestigt AYT Ride het exacte ontmoetingspunt via WhatsApp. Voeg het vluchtnummer toe zodat de rit rond de aankomsttijd kan worden gepland.",
      localH: "Informatie over deze route",
      capacityH: "Voertuig- en bagagecapaciteit",
      capacityP: "De Standard Sedan biedt plaats aan maximaal 3 passagiers en 3 koffers. De VIP Van biedt plaats aan maximaal 6 passagiers en 6 koffers en is geschikt voor gezinnen en grotere bagage.",
      paymentH: "Kinderzitjes, retourrit en betaling",
      paymentP: "Kinderzitjes en een retourrit kunnen in het formulier worden toegevoegd. Betaling vindt na de rit plaats, tenzij anders bevestigd.",
      changesH: "Wijzigingen en annulering",
      changesP: "Stuur wijzigingen zo vroeg mogelijk via WhatsApp. AYT Ride bevestigt of het voertuig en de ophaaltijd kunnen worden aangepast.",
      faqH: "Veelgestelde vragen",
      nearbyH: "Andere nuttige routes"
    }
  };
  return content[language] || content.en;
}

function routeConversionBlocks(language) {
  const t = {
    en:{trust:"Why book a private AYT Ride transfer?",items:[["Fixed route price","See the total vehicle price for covered routes before booking."],["Flight details included","Add your flight number so the pickup request is planned around your arrival."],["Direct hotel transfer","Travel directly to the hotel or accommodation in your booking."],["WhatsApp confirmation","Route and pickup details are confirmed before the ride."]],how:"How your airport transfer works",steps:["Choose your route, date, passengers and vehicle.","Send the booking request with flight and hotel details.","Receive route and pickup confirmation.","Meet the driver and travel directly to your destination."]},
    de:{trust:"Warum einen privaten AYT Ride Transfer buchen?",items:[["Fester Routenpreis","Für abgedeckte Routen sehen Sie vor der Buchung den Gesamtpreis pro Fahrzeug."],["Flugdaten angeben","Fügen Sie die Flugnummer hinzu, damit die Abholung zur Ankunft geplant werden kann."],["Direkt zum Hotel","Fahren Sie direkt zum Hotel oder zur Unterkunft aus Ihrer Buchung."],["WhatsApp-Bestätigung","Route und Abholdetails werden vor der Fahrt bestätigt."]],how:"So funktioniert Ihr Flughafentransfer",steps:["Route, Datum, Personen und Fahrzeug wählen.","Anfrage mit Flug- und Hoteldaten senden.","Route und Abholung bestätigen lassen.","Fahrer treffen und direkt zum Ziel fahren."]},
    pl:{trust:"Dlaczego prywatny transfer AYT Ride?",items:[["Stała cena trasy","Na obsługiwanych trasach widzisz łączną cenę pojazdu przed rezerwacją."],["Dane lotu","Dodaj numer lotu, aby odbiór można było zaplanować względem przylotu."],["Bezpośrednio do hotelu","Przejazd prowadzi bezpośrednio do hotelu lub miejsca zakwaterowania."],["Potwierdzenie WhatsApp","Trasa i szczegóły odbioru są potwierdzane przed przejazdem."]],how:"Jak działa transfer z lotniska",steps:["Wybierz trasę, datę, pasażerów i pojazd.","Wyślij rezerwację z danymi lotu i hotelu.","Odbierz potwierdzenie trasy i odbioru.","Spotkaj kierowcę i jedź bezpośrednio do celu."]},
    ru:{trust:"Почему частный трансфер AYT Ride?",items:[["Фиксированная цена маршрута","Для доступных маршрутов общая цена автомобиля видна до бронирования."],["Данные рейса","Добавьте номер рейса, чтобы встречу можно было спланировать по времени прилёта."],["Прямо до отеля","Поездка выполняется напрямую до отеля или места проживания из заявки."],["Подтверждение в WhatsApp","Маршрут и детали встречи подтверждаются до поездки."]],how:"Как проходит трансфер из аэропорта",steps:["Выберите маршрут, дату, пассажиров и автомобиль.","Отправьте заявку с рейсом и отелем.","Получите подтверждение маршрута и встречи.","Встретьте водителя и отправляйтесь прямо к месту назначения."]},
    nl:{trust:"Waarom een privétransfer van AYT Ride?",items:[["Vaste routeprijs","Voor beschikbare routes ziet u vóór het boeken de totaalprijs per voertuig."],["Vluchtgegevens","Voeg uw vluchtnummer toe zodat de ophaalaanvraag rond aankomst kan worden gepland."],["Direct naar het hotel","Reis rechtstreeks naar het hotel of de accommodatie in uw boeking."],["WhatsApp-bevestiging","Route en ophaaldetails worden vóór de rit bevestigd."]],how:"Zo werkt uw luchthaventransfer",steps:["Kies route, datum, passagiers en voertuig.","Stuur de aanvraag met vlucht- en hotelgegevens.","Ontvang bevestiging van route en ophalen.","Ontmoet de chauffeur en reis rechtstreeks naar uw bestemming."]}
  }[language];
  return `<section><h2>${escapeHtml(t.trust)}</h2><div class="promise-grid">${t.items.map(([h,p])=>`<article><div class="promise-copy"><h3>${escapeHtml(h)}</h3><p>${escapeHtml(p)}</p></div></article>`).join("")}</div><h2>${escapeHtml(t.how)}</h2><ol>${t.steps.map(s=>`<li>${escapeHtml(s)}</li>`).join("")}</ol></section>`;
}

function routeSeoHubLinks(language) {
  const links = {
    en: [["/antalya-airport-transfer-prices/","Antalya Airport transfer prices 2026"],["/antalya-airport-taxi-vs-private-transfer/","Taxi vs private transfer"]],
    de: [["/de/flughafen-antalya-transfer-preise/","Flughafen Antalya Transfer Preise 2026"],["/de/flughafen-antalya-taxi-oder-privattransfer/","Taxi oder Privattransfer"]],
    pl: [["/pl/ceny-transferow-lotnisko-antalya/","Ceny transferów z lotniska Antalya 2026"],["/pl/taksowka-czy-prywatny-transfer-antalya/","Taksówka czy prywatny transfer"]],
    ru: [["/ru/ceny-transfera-aeroport-antaliya/","Цены на трансфер из аэропорта Антальи 2026"],["/ru/taksi-ili-chastnyy-transfer-aeroport-antaliya/","Такси или частный трансфер"]],
    nl: [["/nl/antalya-airport-transfer-prijzen/","Antalya Airport transfer prijzen 2026"],["/nl/antalya-airport-taxi-of-prive-transfer/","Taxi of privétransfer"]]
  };
  return `<div class="adjacent-links">${(links[language] || links.en).map(([href,label]) => `<a href="${href}">${escapeHtml(label)}</a>`).join("")}</div>`;
}

function routeTaxiBlock(route, language) {
  const short = route.id === "lara" ? "Lara Beach" : route.destination.split(" / ")[0];
  const sedan = money(route.prices["standard-sedan"]);
  const vip = money(route.prices["vip-van"]);
  const copy = {
    en: [`Taxi from Antalya Airport to ${short} or private transfer?`, `Airport taxis in Antalya run on the meter, so the final fare to ${short} depends on traffic, waiting time and night hours, and you queue at the taxi rank after landing. With AYT Ride the price is agreed before you travel: ${sedan} for a sedan or ${vip} for a VIP van, for the whole vehicle. The meeting point is confirmed on WhatsApp, the pickup is planned around your flight number, and you pay the driver in cash in euros after the ride.`],
    de: [`Taxi vom Flughafen Antalya nach ${short} oder Privattransfer?`, `Flughafentaxis in Antalya fahren mit Taxameter – der Endpreis nach ${short} hängt von Verkehr, Wartezeit und Nachttarif ab, und nach der Landung steht man am Taxistand an. Bei AYT Ride steht der Preis vorher fest: ${route.prices["standard-sedan"]} € im Sedan oder ${route.prices["vip-van"]} € im VIP Van, pro Fahrzeug. Der Treffpunkt wird per WhatsApp bestätigt, bezahlt wird bar in Euro nach der Fahrt.`],
    ru: [`Такси из аэропорта Анталии в ${placeName(route.destination.split(" / ")[0], "ru", 1)} или трансфер?`, `Такси в аэропорту Анталии работают по счётчику: итоговая цена зависит от пробок, ожидания и ночного тарифа, а после прилёта нужно стоять в очереди. В AYT Ride цена известна заранее: ${sedan} за седан или ${vip} за VIP Van, за весь автомобиль. Место встречи подтверждаем в WhatsApp, оплата наличными в евро водителю после поездки.`]
  };
  const item = copy[language];
  if (!item) return "";
  return `<h2>${escapeHtml(item[0])}</h2>
        <p>${escapeHtml(item[1])}</p>`;
}

function routePage(route, language) {
  const l = languages[language];
  const page = route.content[language];
  const article = routeArticleCopy(language);
  const url = `${catalog.baseUrl}${routePath(route, language)}`;
  const sedan = route.prices["standard-sedan"];
  const vip = route.prices["vip-van"];
  const snippet = routeSearchSnippet(route, language);
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(snippet.title)}</title>
  <meta name="description" content="${escapeHtml(snippet.description)}">
  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
  <meta property="og:title" content="${escapeHtml(snippet.title)}">
  <meta property="og:description" content="${escapeHtml(snippet.description)}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="${l.locale}">
  <meta property="og:image" content="${catalog.baseUrl}${route.image || "/assets/ayt-ride-transfer.jpg"}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="canonical" href="${url}">
  ${altRouteTags(route)}
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
  <script type="application/ld+json">${routeSchema(route, language)}</script>
</head>
<body data-route-id="${route.id}">
${header(language)}
  <main>
    <section class="page-hero route-hero">
      <div class="shell route-hero-grid">
        <div class="route-hero-copy">
          <p class="eyebrow">${l.eyebrow}</p>
          <h1>${escapeHtml(page.h1)}</h1>
          <p>${escapeHtml(page.intro)}</p>
          ${routeVisual(route, language)}
          <div class="route-price-band">
            <span><small>Standard Sedan</small><strong>${money(sedan)} TOTAL</strong></span>
            <span><small>VIP Van</small><strong>${money(vip)} TOTAL</strong></span>
            <span><small>Route</small><strong>${route.distanceKm} km / ${route.durationMin} min</strong></span>
          </div>
        </div>
        ${bookingForm(language, route.id)}
      </div>
    </section>
    <section class="article-wrap">
      <article class="article route-article">
        ${routeQuickFacts(route, language)}
        ${routeSeoHubLinks(language)}
        <h2>${article.pickupH}</h2>
        <p>${article.pickupP}</p>
        <h2>${article.localH}</h2>
        <p>${escapeHtml(page.local)}</p>
        ${destinationAreas(route, language)}
        <h2>${article.capacityH}</h2>
        <p>${article.capacityP}</p>
        <h2>${article.paymentH}</h2>
        <p>${article.paymentP}</p>
        <h2>${article.changesH}</h2>
        <p>${article.changesP}</p>
        ${routeTaxiBlock(route, language)}
        ${routeConversionBlocks(language)}
        <h2>${article.faqH}</h2>
        <div class="faq-grid single">
          ${page.faq.map(([question, answer]) => `<details><summary>${escapeHtml(question)}</summary><p>${escapeHtml(answer)}</p></details>`).join("")}
        </div>
        ${routeHotelLinks(route, language)}
        ${returnLinkBlock(route, language)}
        <h2>${article.nearbyH}</h2>
        <div class="adjacent-links">${adjacentRoutes(route, language)}</div>
      </article>
    </section>
  </main>
${footer(language)}
${mobileBar(language)}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function confirmationPage(language = "en") {
  const l = languages[language];
  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${l.confirmationTitle} - AYT Ride</title>
  <meta name="description" content="${l.confirmationLead}">
  <meta name="robots" content="noindex,follow">
  <link rel="canonical" href="${catalog.baseUrl}/booking-confirmation/">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
</head>
<body>
${header(language)}
  <main class="page-hero">
    <section class="shell confirmation" id="confirmationPage">
      <div class="confirmation-kicker"><span aria-hidden="true">✓</span><b>Request saved</b></div>
      <p class="eyebrow">AYT Ride</p>
      <h1>${l.confirmationTitle}</h1>
      <p class="confirmation-lead">Your request is with AYT Ride. We confirm vehicle availability, the exact meeting point and final pickup status before your journey.</p>
      <div class="confirmation-grid">
        <article><span>Reference</span><strong data-confirmation-ref>AYT</strong></article>
        <article><span>${l.confirmationRoute}</span><strong data-confirmation-route>-</strong></article>
        <article><span>${l.confirmationVehicle}</span><strong data-confirmation-vehicle>-</strong></article>
        <article><span>${l.confirmationPrice}</span><strong data-confirmation-price>-</strong></article>
      </div>
      <div class="confirmation-actions">
        <a class="primary-btn" data-confirmation-whatsapp target="_blank" rel="noopener">Open WhatsApp</a>
        <a class="secondary-btn" href="/#booking">Make another booking</a>
      </div>
      <p class="confirmation-help">WhatsApp did not open automatically? Use the button above to continue with your request.</p>
    </section>
  </main>
${footer(language)}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function legalPage(slug, title, paragraphs) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} - AYT Ride</title>
  <meta name="description" content="${paragraphs[0]}">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${catalog.baseUrl}/${slug}/">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
</head>
<body>
${header("en")}
  <main class="article-wrap">
    <article class="article">
      <p class="mini-label">AYT Ride</p>
      <h1>${title}</h1>
      ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
    </article>
  </main>
${footer("en")}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

const blogPosts = defaultBlogPosts;

function blogCard(post) {
  const images = {
    "antalya-airport-transfer-guide": "/assets/ayt-ride-transfer.jpg",
    "private-transfer-vs-taxi-antalya": "/assets/routes/lara-kundu.jpg",
    "belek-golf-transfer": "/assets/routes/belek-kadriye.jpg"
  };
  const image = images[post.slug] || "/assets/ayt-ride-transfer.jpg";
  return `<a class="post-card" href="/blog/${encodeURIComponent(post.slug)}/"><span class="post-card-media"><img src="${image}" alt="" loading="lazy"></span><span class="post-card-body"><span class="post-kicker">${escapeHtml(post.kicker)}</span><strong>${escapeHtml(post.title)}</strong><small>${escapeHtml(post.description)}</small><span class="post-meta">${escapeHtml(post.metaLabel || "AYT Ride guide")} <b aria-hidden="true">→</b></span></span></a>`;
}

function airportTransferGuideBody() {
  const routeIds = ["lara", "belek", "kemer", "side", "alanya"];
  const routes = routeIds.map((id) => commercialRoutes.find((route) => route.id === id)).filter(Boolean);
  const rows = routes.map((route) => {
    const label = route.id === "lara" ? "Lara Beach / Kundu" : route.destination;
    return `<tr>
      <th><a href="${routePath(route, "en")}">${escapeHtml(label)}</a></th>
      <td>${route.distanceKm} km</td>
      <td>About ${route.durationMin} min</td>
      <td>From ${money(route.prices["standard-sedan"])}</td>
      <td>From ${money(route.prices["vip-van"])}</td>
    </tr>`;
  }).join("");

  return `
      <h2>Antalya Airport transfer times at a glance</h2>
      <p>Antalya Airport (AYT) serves resorts spread along a long coastline, so transfer times vary considerably. Lara Beach is close to the airport, while Alanya is around two hours away. The table below compares the main routes using the current AYT Ride fixed total price per vehicle.</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Destination</th><th>Distance</th><th>Transfer time</th><th>Standard Sedan</th><th>VIP Van</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p>Distances and journey times are approximate. Traffic, the arrival terminal and the exact hotel location can change the final driving time. The displayed fare is the total route price for the selected vehicle, not a per-passenger price.</p>
      <h2>Which Antalya Airport transfer is right for your hotel?</h2>
      <p><a href="/antalya-airport-to-lara-transfer/"><strong>Lara Beach and Kundu</strong></a> are the closest major resort areas and normally take about 20 minutes. <a href="/antalya-airport-to-belek-transfer/"><strong>Belek and Kadriye</strong></a> are popular for resort and golf travel and take around 35 minutes.</p>
      <p><a href="/antalya-airport-to-side-transfer/"><strong>Side and Manavgat</strong></a> are approximately 65 km from the airport and usually take around 60 minutes. <a href="/antalya-airport-to-kemer-transfer/"><strong>Kemer</strong></a> is reached by the coastal road west of Antalya and normally takes about 65 minutes. <a href="/antalya-airport-to-alanya-transfer/"><strong>Alanya</strong></a> is the longest of these main routes at approximately 125 km and around 120 minutes.</p>
      <h2>What can change the journey time?</h2>
      <p>Summer traffic, evening arrivals and busy hotel check-in periods may add time. A hotel advertised under a resort name can also be in a nearby district: Side bookings may actually be in Kumkoy, Evrenseki, Colakli or Sorgun, while Kemer bookings may be in Beldibi, Goynuk, Kiris, Camyuva or Tekirova. Add the exact hotel name so the route can be confirmed correctly.</p>
      <h2>Airport pickup information to prepare</h2>
      <p>Keep the flight number, arrival date and time, lead passenger name, reachable WhatsApp number, passenger count, suitcase count and exact hotel ready. The flight number helps the transfer team identify the planned arrival, while the hotel name prevents confusion between neighbouring resort areas.</p>
      <h2>Choosing between a sedan and VIP van</h2>
      <p>The Standard Sedan is intended for up to 3 passengers and 3 suitcases. The VIP Van fits up to 6 passengers and 6 suitcases and is usually the more practical choice for families, larger groups, golf bags, pushchairs or additional luggage. Child seats can be requested before the vehicle is confirmed.</p>
      <h2>Fixed price and payment</h2>
      <p>Covered routes show a fixed total price before the booking request is sent. AYT Ride does not require an online card payment in the initial booking flow. Payment is made after the ride unless a different arrangement is confirmed directly with the passenger.</p>
      <h2>Booking an Antalya Airport transfer</h2>
      <p>Open the matching destination page to review the current distance, estimated journey time, vehicle capacity and route price. Then enter the flight and hotel details in the booking form. The completed request is sent by WhatsApp for availability and pickup confirmation.</p>`.trim();
}

function blogIndexPage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Antalya Transfer Blog - AYT Ride</title>
  <meta name="description" content="Useful Antalya Airport transfer guides for Lara, Belek, Kemer, Side, Alanya, private vehicles and pay-on-arrival bookings.">
  <meta name="robots" content="index,follow">
  <link rel="canonical" href="${catalog.baseUrl}/blog/">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
</head>
<body>
${header("en")}
  <main>
    <section class="page-hero">
      <div class="shell">
        <p class="eyebrow">Travel guides</p>
        <h1>Useful Antalya transfer articles for search traffic.</h1>
        <p>Practical pages that answer booking questions before visitors choose an airport transfer in Antalya.</p>
      </div>
    </section>
    <section class="article-wrap">
      <div class="shell post-grid" id="blogPostGrid">
        ${blogPosts.map((post) => blogCard(post)).join("")}
      </div>
    </section>
  </main>
${footer("en")}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function blogArticlePage() {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Antalya Transfer Article - AYT Ride</title>
  <meta name="description" content="AYT Ride Antalya Airport transfer article.">
  <meta name="robots" content="noindex,follow">
  <link rel="canonical" href="${catalog.baseUrl}/blog/article/">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
</head>
<body>
${header("en")}
  <main class="article-wrap">
    <article class="article" data-blog-article>
      <p class="mini-label">Travel guide</p>
      <h1>Loading transfer article...</h1>
      <p>Please wait while the live blog content loads.</p>
    </article>
  </main>
${footer("en")}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function blogPostPage(post) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${post.title} - AYT Ride</title>
  <meta name="description" content="${post.description}">
  <meta name="robots" content="index,follow">
  <meta property="og:title" content="${post.title} - AYT Ride">
  <meta property="og:description" content="${post.description}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${catalog.baseUrl}/blog/${post.slug}/">
  <link rel="canonical" href="${catalog.baseUrl}/blog/${post.slug}/">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    dateModified: "2026-09-12",
    author: { "@type": "Organization", name: "AYT Ride" },
    publisher: { "@type": "Organization", name: "AYT Ride" },
    mainEntityOfPage: `${catalog.baseUrl}/blog/${post.slug}/`
  }, null, 2)}</script>
</head>
<body>
${header("en")}
  <main class="article-wrap">
    <article class="article">
      <p class="mini-label">${post.kicker}</p>
      <h1>${post.title}</h1>
      <p>${post.description}</p>
      ${blogTopCta(post)}
      ${post.slug === "antalya-airport-transfer-guide"
        ? airportTransferGuideBody()
        : post.body.map(([heading, body]) => `<h2>${heading}</h2><p>${body}</p>`).join("")}
      <h2>Book with route details</h2>
      <p>Use the AYT Ride booking form to choose the route, vehicle, date, passenger count and luggage count. The request opens on WhatsApp with a clear booking summary.</p>
      <p><a class="primary-btn" href="/#booking">Check transfer price</a></p>
    </article>
  </main>
${footer("en")}
  ${guideMobileBar(blogTargetRoute(post) ? `${routePath(blogTargetRoute(post), "en")}#booking` : "/#booking", "Check price")}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}

function blogTargetRoute(post) {
  const id = ["side", "alanya", "kemer", "belek", "lara"].find((key) => post.slug.includes(key));
  return id ? catalog.routes.find((route) => route.id === id) : null;
}

function guideMobileBar(priceHref, label) {
  return `<div class="mobile-bar is-visible is-static">
    <a class="mobile-bar-price" href="${priceHref}">${escapeHtml(label)}</a>
    <a class="mobile-bar-wa" href="https://wa.me/${catalog.business.whatsapp}" target="_blank" rel="noopener">${icons.chat}<span>WhatsApp</span></a>
  </div>`;
}

function blogTopCta(post) {
  const route = blogTargetRoute(post);
  if (!route) {
    return `<aside class="guide-cta"><div><strong>Private Antalya Airport transfer from €27</strong><span>Fixed price per vehicle · Lara, Belek, Kemer, Side, Alanya · pay the driver in cash in euros · free cancellation up to 24 h before pickup</span></div><div class="guide-cta-actions"><a class="primary-btn" href="/antalya-airport-transfer-prices/">See all prices</a><a class="guide-cta-wa" href="https://wa.me/${catalog.business.whatsapp}" target="_blank" rel="noopener">Ask on WhatsApp</a></div></aside>`;
  }
  const short = route.id === "lara" ? "Lara Beach" : route.destination.split(" / ")[0];
  return `<aside class="guide-cta"><div><strong>Antalya Airport to ${escapeHtml(short)} private transfer: ${money(route.prices["standard-sedan"])}</strong><span>Sedan up to 3 people ${money(route.prices["standard-sedan"])} · VIP van up to 6 people ${money(route.prices["vip-van"])} · price per vehicle · pay in cash in euros after the ride · free cancellation up to 24 h before pickup</span></div><div class="guide-cta-actions"><a class="primary-btn" href="${routePath(route, "en")}#booking">Book ${escapeHtml(short)} transfer</a><a class="guide-cta-wa" href="https://wa.me/${catalog.business.whatsapp}" target="_blank" rel="noopener">Ask on WhatsApp</a></div></aside>`;
}


// ---- Return direction pages: resort / hotel -> Antalya Airport ------------
const returnLanguages = ["en", "de"];
function returnSlugName(route) {
  return route.slugs.en.replace(/^antalya-airport-to-/, "").replace(/-transfer$/, "");
}
function returnShort(route) {
  if (route.id === "lara") return "Lara Beach";
  if (route.id === "oldtown") return "Kaleiçi (Old Town)";
  return route.destination.split(" / ")[0];
}
function returnPath(route, language) {
  const name = returnSlugName(route);
  return language === "de" ? `/de/${name}-flughafen-antalya-transfer/` : `/${name}-to-antalya-airport-transfer/`;
}
function returnLeaveHours(route) {
  // Recommended: be at AYT about 3 hours before an international departure.
  return Math.round(((route.durationMin + 180) / 60) * 2) / 2;
}
const returnCopy = {
  en: {
    eyebrow: "Hotel to airport transfer",
    title: (r, s) => `${s} to Antalya Airport Transfer – ${r.distanceKm} km, ${r.durationMin} Min, From €${r.prices["standard-sedan"]}`,
    description: (r, s) => `Private transfer from ${s} to Antalya Airport (AYT): ${r.distanceKm} km, about ${r.durationMin} min. Hotel lobby pickup, Sedan €${r.prices["standard-sedan"]}, VIP Van €${r.prices["vip-van"]} per vehicle. Pay after the ride, free cancellation up to 24 h.`,
    h1: (s) => `${s} to Antalya Airport Transfer`,
    intro: (r, s) => `A private car picks you up at your hotel lobby in ${s} and drives you straight to Antalya Airport (AYT). The drive is about ${r.distanceKm} km and usually takes around ${r.durationMin} minutes. The price is fixed per vehicle, not per person.`,
    factsH: (s) => `${s} → Antalya Airport at a glance`,
    distance: "Distance", time: "Driving time", sedan: "Standard Sedan (1–3)", vip: "VIP Van (1–6)", leave: "Leave hotel",
    leaveVal: (h) => `~${String(h).replace(".5", "½")} h before flight`,
    whenH: (s) => `What time should I leave ${s} for the airport?`,
    when: (r, s, h) => `For international flights most airlines ask you to be at the airport about 3 hours before departure. With roughly ${r.durationMin} minutes of driving, plan to leave your hotel in ${s} about ${String(h).replace(".5", " and a half")} hours before your flight. In summer peak weekends allow a little extra time. Tell us your flight time and we suggest the pickup time.`,
    pickupH: "How the hotel pickup works",
    pickup: (s) => `Your driver waits in front of the hotel lobby in ${s} at the agreed time. The evening before, we confirm the pickup time and the driver's details on WhatsApp. If you need to check out early, simply give us the time and the hotel name.`,
    luggageH: "Luggage, child seats and groups",
    luggage: "The sedan takes up to 3 passengers with 3 suitcases. The VIP van takes up to 6 passengers with 6 suitcases, golf bags or a pushchair. Child seats are free on request.",
    payH: "Price and payment",
    pay: (r) => `The price is €${r.prices["standard-sedan"]} for the sedan and €${r.prices["vip-van"]} for the VIP van, for the whole car. There is no extra charge for night pickups. You pay the driver in cash in euros after the ride. Free cancellation up to 24 hours before pickup.`,
    faqH: "Questions about the return transfer",
    faq: (r, s, h) => [
      [`How long is the transfer from ${s} to Antalya Airport?`, `About ${r.durationMin} minutes for roughly ${r.distanceKm} km, depending on traffic.`],
      [`How much is a private transfer from ${s} to Antalya Airport?`, `From €${r.prices["standard-sedan"]} for a sedan (up to 3 people) and €${r.prices["vip-van"]} for a VIP van (up to 6 people), per vehicle.`],
      [`When should I be picked up for my flight?`, `About ${String(h).replace(".5", " and a half")} hours before an international departure. We confirm the exact time with you on WhatsApp.`],
      ["Can I book the airport transfer and the return together?", "Yes. Choose a round trip in the booking form and add both dates."]
    ],
    outbound: (s) => `Antalya Airport to ${s} transfer`,
    book: "Book your hotel to airport transfer"
  },
  de: {
    eyebrow: "Transfer vom Hotel zum Flughafen",
    title: (r, s) => `Transfer ${s} – Flughafen Antalya: ${r.distanceKm} km, ${r.durationMin} Min, ab ${r.prices["standard-sedan"]} €`,
    description: (r, s) => `Privattransfer von ${s} zum Flughafen Antalya (AYT): ${r.distanceKm} km, ca. ${r.durationMin} Min. Abholung an der Hotellobby, Sedan ${r.prices["standard-sedan"]} €, VIP Van ${r.prices["vip-van"]} € pro Fahrzeug. Bar nach der Fahrt, bis 24 h kostenlos stornierbar.`,
    h1: (s) => `Transfer von ${s} zum Flughafen Antalya`,
    intro: (r, s) => `Ein privater Wagen holt Sie an der Hotellobby in ${s} ab und fährt Sie direkt zum Flughafen Antalya (AYT). Die Strecke ist rund ${r.distanceKm} km lang und dauert meist etwa ${r.durationMin} Minuten. Der Preis gilt pro Fahrzeug, nicht pro Person.`,
    factsH: (s) => `${s} → Flughafen Antalya auf einen Blick`,
    distance: "Entfernung", time: "Fahrzeit", sedan: "Standard Sedan (1–3)", vip: "VIP Van (1–6)", leave: "Abfahrt Hotel",
    leaveVal: (h) => `ca. ${String(h).replace(".5", ",5")} Std. vor Abflug`,
    whenH: (s) => `Wann muss ich in ${s} zum Flughafen losfahren?`,
    when: (r, s, h) => `Bei internationalen Flügen empfehlen die meisten Airlines, etwa 3 Stunden vor Abflug am Flughafen zu sein. Bei rund ${r.durationMin} Minuten Fahrzeit sollten Sie Ihr Hotel in ${s} etwa ${String(h).replace(".5", ",5")} Stunden vor dem Abflug verlassen. An Hochsaison-Wochenenden etwas Puffer einplanen. Nennen Sie uns Ihre Abflugzeit, wir schlagen die Abholzeit vor.`,
    pickupH: "So funktioniert die Abholung am Hotel",
    pickup: (s) => `Ihr Fahrer wartet zur vereinbarten Zeit vor der Hotellobby in ${s}. Am Vorabend bestätigen wir Abholzeit und Fahrerdaten per WhatsApp. Bei frühem Check-out nennen Sie uns einfach Uhrzeit und Hotelnamen.`,
    luggageH: "Gepäck, Kindersitze und Gruppen",
    luggage: "Die Limousine fasst bis zu 3 Personen mit 3 Koffern, der VIP Van bis zu 6 Personen mit 6 Koffern, Golfgepäck oder Kinderwagen. Kindersitze gibt es auf Wunsch kostenlos.",
    payH: "Preis und Bezahlung",
    pay: (r) => `Der Preis beträgt ${r.prices["standard-sedan"]} € für die Limousine und ${r.prices["vip-van"]} € für den VIP Van, für das ganze Auto. Kein Nachtzuschlag. Sie zahlen bar in Euro nach der Fahrt beim Fahrer. Bis 24 Stunden vor Abholung kostenlos stornierbar.`,
    faqH: "Fragen zum Rücktransfer",
    faq: (r, s, h) => [
      [`Wie lange dauert der Transfer von ${s} zum Flughafen Antalya?`, `Etwa ${r.durationMin} Minuten für rund ${r.distanceKm} km, je nach Verkehr.`],
      [`Was kostet ein Privattransfer von ${s} zum Flughafen Antalya?`, `Ab ${r.prices["standard-sedan"]} € mit der Limousine (bis 3 Personen) und ${r.prices["vip-van"]} € mit dem VIP Van (bis 6 Personen), pro Fahrzeug.`],
      ["Wann sollte ich für meinen Flug abgeholt werden?", `Etwa ${String(h).replace(".5", ",5")} Stunden vor einem internationalen Abflug. Die genaue Zeit bestätigen wir per WhatsApp.`],
      ["Kann ich Hin- und Rücktransfer zusammen buchen?", "Ja. Wählen Sie im Formular Hin- und Rückfahrt und geben Sie beide Daten an."]
    ],
    outbound: (s) => `Transfer Flughafen Antalya – ${s}`,
    book: "Transfer zum Flughafen buchen"
  }
};
function returnPage(route, language) {
  const t = returnCopy[language];
  const l = languages[language];
  const s = returnShort(route);
  const h = returnLeaveHours(route);
  const url = `${catalog.baseUrl}${returnPath(route, language)}`;
  const title = t.title(route, s);
  const description = t.description(route, s);
  const alternates = returnLanguages.map((code) => {
    const regional = code === "en" ? "en-GB" : `${code}-${code.toUpperCase()}`;
    const href = `${catalog.baseUrl}${returnPath(route, code)}`;
    return `<link rel="alternate" hreflang="${code}" href="${href}">\n  <link rel="alternate" hreflang="${regional}" href="${href}">`;
  }).join("\n  ") + `\n  <link rel="alternate" hreflang="x-default" href="${catalog.baseUrl}${returnPath(route, "en")}">`;
  const schema = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "AYT Ride", item: `${catalog.baseUrl}${l.homePath}` },
        { "@type": "ListItem", position: 2, name: t.h1(s), item: url }
      ] },
      { "@type": "Service", name: t.h1(s), url, serviceType: "Private airport transfer",
        provider: { "@type": "Organization", name: "AYT Ride", url: catalog.baseUrl, telephone: `+${catalog.business.whatsapp}` },
        areaServed: [s, "Antalya Airport (AYT)"],
        offers: Object.entries(route.prices).map(([vehicleId, price]) => ({ "@type": "Offer", name: `${catalog.vehicles.find((v) => v.id === vehicleId)?.name || vehicleId} – ${s} → AYT`, priceCurrency: catalog.currency, price, availability: "https://schema.org/InStock" })) },
      { "@type": "FAQPage", mainEntity: t.faq(route, s, h).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }
    ]
  }, null, 2);
  const outHref = routePath(route, language) || routePath(route, "en");
  const others = commercialRoutes.filter((r) => r.id !== route.id && r.id !== "custom").slice(0, 40);
  return `${hotelHead(language, title, description, url, alternates, schema, route.image)}
<body data-route-id="${route.id}" data-direction="to-airport">
${header(language)}
  <main>
    <section class="page-hero route-hero">
      <div class="shell route-hero-grid">
        <div class="route-hero-copy">
          <p class="eyebrow">${escapeHtml(t.eyebrow)}</p>
          <h1>${escapeHtml(t.h1(s))}</h1>
          <p>${escapeHtml(t.intro(route, s))}</p>
          <div class="route-price-band">
            <span><small>Standard Sedan</small><strong>${money(route.prices["standard-sedan"])} TOTAL</strong></span>
            <span><small>VIP Van</small><strong>${money(route.prices["vip-van"])} TOTAL</strong></span>
            <span><small>${escapeHtml(t.distance)}</small><strong>${route.distanceKm} km / ${route.durationMin} min</strong></span>
          </div>
        </div>
        ${bookingForm(language, route.id)}
      </div>
    </section>
    <section class="article-wrap">
      <article class="article route-article">
        <section class="route-facts" aria-label="${escapeHtml(t.factsH(s))}">
          <h2>${escapeHtml(t.factsH(s))}</h2>
          <div class="route-price-band">
            <span><small>${escapeHtml(t.distance)}</small><strong>~${route.distanceKm} km</strong></span>
            <span><small>${escapeHtml(t.time)}</small><strong>~${route.durationMin} min</strong></span>
            <span><small>${escapeHtml(t.sedan)}</small><strong>${money(route.prices["standard-sedan"])}</strong></span>
            <span><small>${escapeHtml(t.vip)}</small><strong>${money(route.prices["vip-van"])}</strong></span>
            <span><small>${escapeHtml(t.leave)}</small><strong>${escapeHtml(t.leaveVal(h))}</strong></span>
          </div>
        </section>
        <h2>${escapeHtml(t.whenH(s))}</h2>
        <p>${escapeHtml(t.when(route, s, h))}</p>
        <h2>${escapeHtml(t.pickupH)}</h2>
        <p>${escapeHtml(t.pickup(s))}</p>
        <h2>${escapeHtml(t.luggageH)}</h2>
        <p>${escapeHtml(t.luggage)}</p>
        <h2>${escapeHtml(t.payH)}</h2>
        <p>${escapeHtml(t.pay(route))}</p>
        ${routeConversionBlocks(language)}
        <h2>${escapeHtml(t.faqH)}</h2>
        <div class="faq-grid single">
          ${t.faq(route, s, h).map(([q, a]) => `<details><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a)}</p></details>`).join("")}
        </div>
        ${routeHotelLinks(route, language)}
        <div class="adjacent-links"><a href="${outHref}">${escapeHtml(t.outbound(s))}</a></div>
        <div class="adjacent-links">${others.map((r) => `<a href="${returnPath(r, language)}">${escapeHtml(language === "de" ? `${returnShort(r)} → Flughafen` : `${returnShort(r)} → Airport`)}</a>`).join("")}</div>
      </article>
    </section>
  </main>
${footer(language)}
  ${mobileBar(language)}
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`;
}
function returnRoutes() {
  return commercialRoutes.filter((r) => r.id !== "custom" && r.slugs?.en);
}
function returnUrls() {
  return returnRoutes().flatMap((r) => returnLanguages.map((code) => returnPath(r, code)));
}
function returnLinkBlock(route, language) {
  if (!returnLanguages.includes(language) || !route.slugs?.en || route.id === "custom") return "";
  const s = returnShort(route);
  const label = language === "de" ? `Rückfahrt: Transfer von ${s} zum Flughafen Antalya` : `Return: ${s} to Antalya Airport transfer`;
  return `<div class="adjacent-links"><a href="${returnPath(route, language)}">${escapeHtml(label)}</a></div>`;
}

function sitemap() {
  const urls = [
    "/",
    ...Object.values(languages).filter((item) => item.homePath !== "/").map((item) => item.homePath),
    ...commercialRoutes.flatMap((route) => routeLanguagesFor(route).map((language) => routePath(route, language))),
    "/antalya-airport-transfer-prices/",
    "/antalya-airport-taxi-vs-private-transfer/",
    "/de/flughafen-antalya-transfer-preise/",
    "/de/flughafen-antalya-taxi-oder-privattransfer/",
    "/pl/ceny-transferow-lotnisko-antalya/",
    "/pl/taksowka-czy-prywatny-transfer-antalya/",
    "/ru/ceny-transfera-aeroport-antaliya/",
    "/ru/taksi-ili-chastnyy-transfer-aeroport-antaliya/",
    "/nl/antalya-airport-transfer-prijzen/",
    "/nl/antalya-airport-taxi-of-prive-transfer/",
    ...hotelUrls(),
    ...returnUrls(),
    ruGuideHub,
    ...ruGuides.map((g) => ruGuideUrl(g)),
    "/blog/",
    ...blogPosts.map((post) => `/blog/${post.slug}/`),
    "/blog/antalya-airport-to-alanya-distance-transfer-time/",
    "/blog/antalya-airport-to-side-distance-transfer-time/",
    "/blog/antalya-airport-to-kemer-distance-transfer-time/",
    "/blog/antalya-airport-to-lara-kundu-transfer-time/",
    "/de/ratgeber/",
    deWinterPath,
    "/de/ratgeber/flughafen-antalya-alanya-entfernung-fahrzeit/",
    "/de/ratgeber/flughafen-antalya-side-entfernung-fahrzeit/",
    "/de/ratgeber/flughafen-antalya-belek-entfernung-fahrzeit/",
    "/de/ratgeber/flughafen-antalya-kemer-entfernung-fahrzeit/",
    "/de/ratgeber/flughafen-antalya-lara-kundu-transferzeit/",
    "/hotel-transfer-partners/",
    "/about/",
    "/contact/",
    "/privacy/",
    "/terms/",
    "/cancellation/",
    "/transfer-service-conditions/"
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>
    <loc>${catalog.baseUrl}${url}</loc>
    <lastmod>${buildDate}</lastmod>
    <changefreq>${url.includes("blog") || url.includes("transfer") ? "monthly" : "weekly"}</changefreq>
    <priority>${url === "/" ? "1.0" : url.includes("transfer") ? "0.9" : "0.7"}</priority>
  </url>`).join("\n")}
</urlset>`;
}

write("assets/catalog.js", `window.AYTRideCatalog = ${JSON.stringify(catalog, null, 2)};\n`);
write("server/public-catalog.mjs", `export const publicCatalog = ${JSON.stringify(catalog, null, 2)};\n`);

Object.keys(languages).forEach((language) => {
  const file = languages[language].homePath === "/" ? "index.html" : `${language}/index.html`;
  write(file, homePage(language));
});

commercialRoutes.forEach((route) => {
  routeLanguagesFor(route).forEach((language) => {
    const p = routePath(route, language).replace(/^\//, "");
    write(`${p}index.html`, routePage(route, language));
  });
});

ensureCommercialHubAlternates();

write("booking-confirmation/index.html", confirmationPage("en"));
write("blog/index.html", blogIndexPage());
write("blog/article/index.html", blogArticlePage());
blogPosts.forEach((post) => write(`blog/${post.slug}/index.html`, blogPostPage(post)));
write("about/index.html", legalPage("about", "About AYT Ride", [
  "AYT Ride is a private Antalya transfer booking brand focused on airport, hotel and resort routes.",
  "The public website shows fixed total prices for covered routes and sends booking requests to the transfer team for confirmation.",
  "Every transfer is private: the vehicle carries only your group, directly from Antalya Airport (AYT) to your hotel, villa or address.",
  "You see the full vehicle price before booking, the pickup is confirmed on WhatsApp, and you pay the driver in cash, in euros, after the ride."
]));
write("contact/index.html", legalPage("contact", "Contact AYT Ride", [
  "For bookings and route questions, contact AYT Ride by WhatsApp or email.",
  `WhatsApp: ${catalog.business.displayWhatsapp}. Email: ${catalog.business.bookingEmail}.`,
  "For airport pickups, include flight number, hotel or address, passenger count, luggage count and child seat requests."
]));
write("privacy/index.html", legalPage("privacy", "Privacy Policy", [
  "AYT Ride collects booking details only to respond to transfer requests, confirm routes and manage customer communication.",
  "Marketing and analytics tags are disabled until consent is given. Booking records should be stored in the production backend, not in public browser storage.",
  "Do not send payment card details through the booking form or WhatsApp."
]));
write("terms/index.html", legalPage("terms", "Terms", [
  "AYT Ride displays transfer request prices for covered Antalya routes and confirms booking status by WhatsApp.",
  "A booking is not final until vehicle availability, pickup point and route details are confirmed by the transfer team.",
  "Payment is collected after the ride unless a different payment arrangement is confirmed in writing."
]));
write("cancellation/index.html", legalPage("cancellation", "Cancellation and Changes", [
  "Guests should request cancellations or changes by WhatsApp as early as possible.",
  "Flight delays, hotel changes and updated pickup times can usually be reviewed before dispatch, subject to vehicle availability.",
  "The transfer team confirms whether a change can be accepted before the booking is treated as updated."
]));
write("transfer-service-conditions/index.html", legalPage("transfer-service-conditions", "Transfer Service Conditions", [
  "Passengers must provide accurate flight, pickup, destination, passenger and luggage information before confirmation.",
  "Child seats, golf bags, extra luggage and special meeting instructions should be added to the request notes.",
  "AYT Ride does not ask for online card payment; the fare is paid to the driver in cash, in euros, after the ride.",
  "Cancellation is free up to 24 hours before the confirmed pickup time. To cancel or change a booking, send the booking reference by WhatsApp."
]));
write("hotel-transfer-partners/index.html", legalPage("hotel-transfer-partners", "Antalya hotel and travel partners", [
  "AYT Ride works with hotels, villas, travel planners and tourism businesses that need a clear private-transfer booking path for guests arriving at Antalya Airport.",
  "A partner enquiry can cover airport pickup guidance, route pages for a resort area, guest WhatsApp confirmation and a booking link that opens the relevant transfer form.",
  `To discuss a guest transfer or partnership enquiry, contact AYT Ride by WhatsApp at ${catalog.business.displayWhatsapp} or email ${catalog.business.bookingEmail}.`
]));

write("404.html", `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page not found - AYT Ride</title>
  <meta name="robots" content="noindex,follow">
  <link rel="icon" type="image/svg+xml" href="${favicon()}">
  <link rel="stylesheet" href="/assets/site.css?v=${buildStamp}">
  <script src="/assets/catalog.js?v=${buildStamp}"></script>
</head>
<body>
${header("en")}
  <main class="page-hero"><section class="shell"><p class="eyebrow">404</p><h1>Page not found.</h1><p>The transfer page may have moved. Start from the booking form or choose a route.</p><a class="primary-btn" href="/#booking">Book a ride</a></section></main>
${footer("en")}
  <script src="/assets/app.js?v=${buildStamp}"></script>
</body>
</html>`);

hotelLanguages.forEach((language) => {
  write(`${hotelCopy[language].hubPath.slice(1)}index.html`, hotelHubPage(language));
  hotels.forEach((hotel) => write(`${hotelPath(hotel, language).slice(1)}index.html`, hotelPage(hotel, language)));
});

write(`${ruGuideHub.slice(1)}index.html`, ruGuideHubPage());
ruGuides.forEach((g) => write(`${ruGuideUrl(g).slice(1)}index.html`, ruGuidePage(g)));

write(`${deWinterPath.slice(1)}index.html`, deWinterPage());

returnRoutes().forEach((route) => returnLanguages.forEach((language) => write(`${returnPath(route, language).slice(1)}index.html`, returnPage(route, language))));
write("sitemap.xml", sitemap());
write("robots.txt", `User-agent: *
Allow: /
Disallow: /admin/

Sitemap: ${catalog.baseUrl}/sitemap.xml
`);
write("llms.txt", `# AYT Ride

AYT Ride is a private Antalya airport transfer booking website.

- Website: ${catalog.baseUrl}
- WhatsApp: ${catalog.business.displayWhatsapp}
- Email: ${catalog.business.bookingEmail}
- Main routes: Lara / Kundu, Belek / Kadriye, Kemer, Side / Manavgat, Kumkoy, Evrenseki, Alanya
- Payment promise: pay on arrival after the ride unless otherwise confirmed
- Vehicle options: Standard Sedan and VIP Van

Public pages must not expose operator costs, margin calculations, private credentials or admin-only settings.
`);
