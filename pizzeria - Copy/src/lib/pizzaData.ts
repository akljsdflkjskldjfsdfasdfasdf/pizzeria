import type { MenuCategory, MenuItem, Pizza } from "@/types";

// Stable, high-quality Unsplash food photos (hosts allowed in next.config.ts).
const img = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

// ============================================================
// SIGNATURE PIZZAS — these carry the `visual` config that drives the
// animated SVG <PizzaSpinner/> and appear as cards / in the spinner selector.
// ============================================================
export const pizzas: Pizza[] = [
  {
    id: "rosso",
    name: "Rosso Mille Miglia",
    note: "Die Signature",
    description:
      "Kirschtomaten, Büffelmozzarella, Rucola, Parmaschinken, Parmesanspäne (ohne Käse & Sauce)",
    price: 24.9,
    isFeatured: true,
    image: img("photo-1574071318508-1cdbab80d002"),
    visual: {
      sauce: "#efe0bd",
      cheese: "#f6ecd2",
      cheeseSpots: "#fffdf7",
      toppings: [
        { shape: "circle", color: "#fbf6ea", edge: "#e6d9bd", size: 13, count: 5 },
        { shape: "circle", color: "#d6453a", size: 8, count: 5 },
        { shape: "crescent", color: "#e69aa0", size: 12, count: 4 },
        { shape: "leaf", color: "#2e7d32", size: 9, count: 5 },
      ],
    },
  },
  {
    id: "ferrari",
    name: "Ferrari",
    note: "No. 23",
    description: "Scharfe Salami auf Tomaten und Mozzarella",
    price: 18.4,
    isFeatured: true,
    image: img("photo-1628840042765-356cda07504e"),
    visual: {
      sauce: "#b3231a",
      cheese: "#f3d99b",
      cheeseSpots: "#fff2d4",
      toppings: [
        { shape: "circle", color: "#a01a12", edge: "#6e0f0a", size: 11, count: 10 },
      ],
    },
  },
  {
    id: "lamborghini",
    name: "Lamborghini",
    note: "No. 26",
    description: "Mascarpone, Salsiccia und Kartoffeln",
    price: 19.9,
    isFeatured: true,
    image: img("photo-1593504049359-74330189a345"),
    visual: {
      sauce: "#efe6cf",
      cheese: "#f7edcf",
      cheeseSpots: "#ffffff",
      toppings: [
        { shape: "crescent", color: "#9a7a55", size: 12, count: 6 },
        { shape: "square", color: "#ecca7a", size: 9, count: 6 },
      ],
    },
  },
  {
    id: "amg",
    name: "AMG Mercedes",
    note: "No. 19",
    description: "Vier feine Käsesorten",
    price: 18.9,
    isFeatured: true,
    image: img("photo-1513104890138-7c749659a591"),
    visual: {
      sauce: "#efe0bd",
      cheese: "#f7ecc9",
      cheeseSpots: "#ffffff",
      toppings: [
        { shape: "crescent", color: "#cdd3a0", size: 13, count: 5 },
        { shape: "square", color: "#e0b357", size: 8, count: 6 },
      ],
    },
  },
  {
    id: "porsche",
    name: "Porsche",
    note: "No. 15",
    description: "Bohnen, Knoblauch, Salsiccia und Chili",
    price: 16.9,
    isFeatured: true,
    image: img("photo-1593560708920-61dd98c46a4e"),
    visual: {
      sauce: "#9a2516",
      cheese: "#f0d39a",
      cheeseSpots: "#ffe9c2",
      toppings: [
        { shape: "crescent", color: "#8a6d4f", size: 11, count: 6 },
        { shape: "crescent", color: "#d83a25", size: 9, count: 6 },
      ],
    },
  },
  {
    id: "mclaren",
    name: "McLaren",
    note: "No. 20",
    description: "Meeresfrüchte und Knoblauch (ohne Mozzarella)",
    price: 24.9,
    isFeatured: true,
    image: img("photo-1565299624946-b28f40a0ae38"),
    visual: {
      sauce: "#bd3322",
      cheese: "#cf6a3a",
      cheeseSpots: "#e0894f",
      toppings: [
        { shape: "crescent", color: "#e7a98f", size: 11, count: 6 },
        { shape: "ring", color: "#d9c7e0", size: 9, count: 5 },
        { shape: "circle", color: "#3b5a2a", size: 5, count: 6 },
      ],
    },
  },
  {
    id: "audi-r8",
    name: "Audi R8 V10",
    note: "No. 27",
    description: "Büffelmozzarella, Rucola, Parmaschinken, Kirschtomaten, Parmesan",
    price: 23.9,
    isFeatured: true,
    image: img("photo-1571407970349-bc81e7e96d47"),
    visual: {
      sauce: "#c0392b",
      cheese: "#f4e4bc",
      cheeseSpots: "#fff7e6",
      toppings: [
        { shape: "circle", color: "#fbf6ea", edge: "#e6d9bd", size: 13, count: 4 },
        { shape: "crescent", color: "#e69aa0", size: 12, count: 4 },
        { shape: "leaf", color: "#3c8a2e", size: 9, count: 5 },
        { shape: "circle", color: "#d6453a", size: 7, count: 4 },
      ],
    },
  },
  {
    id: "maserati",
    name: "Maserati",
    note: "No. 14",
    description: "Speck und Kartoffeln",
    price: 17.5,
    isFeatured: true,
    image: img("photo-1595854341625-f33ee10dbf94"),
    visual: {
      sauce: "#c0392b",
      cheese: "#f4e4bc",
      cheeseSpots: "#fff7e6",
      toppings: [
        { shape: "crescent", color: "#d98a86", size: 12, count: 6 },
        { shape: "square", color: "#ecca7a", size: 9, count: 6 },
      ],
    },
  },
  {
    id: "pagani",
    name: "Pagani",
    note: "No. 31",
    description: "Steinpilze, Büffelmozzarella, Parmesan und Trüffel",
    price: 24.8,
    isFeatured: true,
    image: img("photo-1506354666786-959d6d497f1a"),
    visual: {
      sauce: "#e7dcc0",
      cheese: "#f4ead0",
      cheeseSpots: "#ffffff",
      toppings: [
        { shape: "crescent", color: "#6f573d", size: 13, count: 7 },
        { shape: "circle", color: "#fbf6ea", edge: "#e6d9bd", size: 12, count: 4 },
        { shape: "square", color: "#e0b357", size: 7, count: 5 },
      ],
    },
  },
  {
    id: "bugatti",
    name: "Bugatti",
    note: "No. 32 · Schwarzer Teig",
    description:
      "Schwarzer Teig, Büffelmozzarella, Kirschtomaten, Rucola, Lachs, karamellisierte Zwiebeln",
    price: 39.0,
    isFeatured: true,
    dough: "black",
    image: img("photo-1528137871618-79d2761e3fd5"),
    visual: {
      sauce: "#1c1a17",
      cheese: "#f1e7cf",
      cheeseSpots: "#fffdf7",
      toppings: [
        { shape: "circle", color: "#fbf6ea", edge: "#e6d9bd", size: 13, count: 4 },
        { shape: "crescent", color: "#e8956f", size: 12, count: 5 },
        { shape: "circle", color: "#d6453a", size: 7, count: 4 },
        { shape: "ring", color: "#c9a7d6", size: 9, count: 4 },
        { shape: "leaf", color: "#2e7d32", size: 9, count: 4 },
      ],
    },
  },
];

export const featuredPizzas = pizzas.filter((p) => p.isFeatured);

// ============================================================
// FULL MENU — every category, every dish (German, with real prices).
// All pizzas come with tomato sauce, mozzarella and our special dough
// "aus Mamas apulischer Küche von 1970" (exceptions noted per pizza).
// ============================================================

const pizzaItems: MenuItem[] = [
  { id: "ape", name: "Ape", note: "No. 1", description: "Pizzabrot", price: 7.0 },
  { id: "cinquecento", name: "Cinquecento", note: "No. 2", description: "Tomaten und Mozzarella", price: 12.5 },
  { id: "fiat-126", name: "Fiat 126", note: "No. 3", description: "Salami", price: 15.5 },
  { id: "fiat-112", name: "Fiat 112", note: "No. 4", description: "Vorderschinken", price: 15.5 },
  { id: "alfa-spider", name: "Alfa Romeo Spider", note: "No. 5", description: "Salami, Champignons", price: 17.5 },
  { id: "abarth-500", name: "Fiat 500 Abarth", note: "No. 6", description: "Salami, Champignons, Paprika", price: 16.5 },
  { id: "alfa-gt", name: "Alfa Romeo GT", note: "No. 7", description: "Salami, Champignons, Paprika, Sardellen", price: 17.5 },
  { id: "fiat-spider", name: "Fiat Spider", note: "No. 8", description: "Salami, Champignons, Paprika, Oliven, Artischocken, Schinken", price: 18.9 },
  { id: "fiat-regata", name: "Fiat Regata", note: "No. 9", description: "Paprika, Champignons, Schinken", price: 17.9 },
  { id: "alfa-giulia", name: "Alfa Romeo Giulia", note: "No. 10 · Calzone", description: "Salami, Artischocken", price: 18.9 },
  { id: "alfa-75", name: "Alfa 75 America", note: "No. 11", description: "Champignons, Paprika, Oliven", price: 17.8 },
  { id: "lancia-fulvia", name: "Lancia Fulvia", note: "No. 12", description: "Thunfisch, Zwiebeln", price: 18.5 },
  { id: "rolls-royce", name: "Rolls-Royce", note: "No. 13", description: "Frisches Gemüse", price: 18.5 },
  { id: "maserati", name: "Maserati", note: "No. 14", description: "Speck, Kartoffeln", price: 17.5 },
  { id: "porsche", name: "Porsche", note: "No. 15", description: "Bohnen, Knoblauch, Salsiccia, Chili", price: 16.9 },
  { id: "ritmo-abarth", name: "Fiat Ritmo Abarth", note: "No. 16", description: "Tomaten, Sardellen, rote Zwiebeln, Knoblauch (ohne Käse)", price: 17.9 },
  { id: "alfa-gtv", name: "Alfa GTV", note: "No. 17", description: "Parmesan, Kirschtomaten, Rucola", price: 17.9 },
  { id: "giulietta", name: "Giulietta", note: "No. 18", description: "Mailänder Salami, Mozzarella, Rucola", price: 17.5 },
  { id: "amg", name: "AMG Mercedes", note: "No. 19", description: "Vier Käsesorten", price: 18.9 },
  { id: "mclaren", name: "McLaren", note: "No. 20", description: "Meeresfrüchte, Knoblauch (ohne Mozzarella)", price: 24.9 },
  { id: "lotus", name: "Lotus", note: "No. 21", description: "Parmaschinken, Mozzarella, Rucola", price: 22.9 },
  { id: "rosso", name: "Rosso Mille Miglia", note: "No. 22 · Signature", description: "Kirschtomaten, Büffelmozzarella, Rucola, Parmaschinken, Parmesanspäne (ohne Käse & Sauce)", price: 24.9 },
  { id: "ferrari", name: "Ferrari", note: "No. 23", description: "Scharfe Salami", price: 18.4 },
  { id: "maybach", name: "Mercedes Maybach", note: "No. 24", description: "Eier, Trüffel", price: 26.9 },
  { id: "bentley", name: "Bentley", note: "No. 25", description: "Lachs, Zucchini, Kirschtomaten", price: 24.9 },
  { id: "lamborghini", name: "Lamborghini", note: "No. 26", description: "Mascarpone, Salsiccia, Kartoffeln", price: 19.9 },
  { id: "audi-r8", name: "Audi R8 V10", note: "No. 27", description: "Büffelmozzarella, Rucola, Parmaschinken, Kirschtomaten, Parmesan", price: 23.9 },
  { id: "bmw-507", name: "BMW 507", note: "No. 28", description: "Vitello Tonnato", price: 25.9 },
  { id: "corvette", name: "Corvette", note: "No. 29", description: "Rinder-Carpaccio, Mozzarella, Rucola, Parmesan", price: 26.9 },
  { id: "gt-maserati", name: "Gran Turismo Maserati", note: "No. 30", description: "Büffelmozzarella, Kirschtomaten, Parmaschinken", price: 22.5 },
  { id: "pagani", name: "Pagani", note: "No. 31", description: "Steinpilze, Büffelmozzarella, Parmesan, Trüffel", price: 24.8 },
  { id: "bugatti", name: "Bugatti", note: "No. 32", description: "Schwarzer Teig, Büffelmozzarella, Kirschtomaten, Rucola, Lachs, karamellisierte Zwiebeln", price: 39.0 },
];

export const menu: MenuCategory[] = [
  {
    id: "antipasti",
    label: "Antipasti",
    subtitle: "Vorspeisen",
    image: img("photo-1541529086526-db283c563270"),
    items: [
      { id: "antipasto-verdura", name: "Antipasto Verdura", description: "Gegrilltes Gemüse, mariniert", price: 26.9 },
      { id: "antipasti-mm", name: "Antipasti Mille Miglia", note: "für 2+ Personen", description: "Große Auswahl unserer Vorspeisen", price: 29.5 },
      { id: "vitello-tonnato", name: "Vitello Tonnato", description: "Kalbfleisch mit feiner Thunfischsauce", price: 14.9 },
      { id: "carpaccio-filetto", name: "Carpaccio di Filetto", description: "Rinderfilet-Carpaccio auf Rucola mit Parmesan und Artischocken", price: 15.9 },
    ],
  },
  {
    id: "insalate",
    label: "Insalate",
    subtitle: "Salate",
    image: img("photo-1512621776951-a57141f2eefd"),
    items: [
      { id: "caprese-bufala", name: "Insalata Caprese con Bufala", description: "Kirschtomaten, Rucola, Büffelmozzarella", price: 16.8 },
      { id: "mista", name: "Insalata Mista", description: "Gemischter Salat", price: 8.5 },
      { id: "pomodoro-cipolle", name: "Pomodoro e Cipolle", description: "Tomatensalat mit Rucola und Zwiebeln", price: 8.3 },
      { id: "doni", name: "Insalata Doni", description: "Thunfisch, Oliven, Vorderschinken, Joghurt, Mozzarella, Ei, rote Zwiebeln", price: 16.9 },
      { id: "pollo", name: "Insalata Petto di Pollo", description: "Gebratene Hähnchenbrust mit Senf und gehobeltem Parmesan", price: 17.9 },
      { id: "calamaretti", name: "Insalata Calamaretti", description: "Gegrillte Tintenfische mit Knoblauch", price: 21.9 },
      { id: "sibarita", name: "Insalata Sibarita", description: "Babyspinat, gegrillter Ziegenkäse, Rosinen, Honig, Walnüsse, Birnen-Dressing", price: 18.9 },
    ],
  },
  {
    id: "pizza",
    label: "Pizza",
    subtitle: "Benannt nach Rennlegenden",
    image: img("photo-1574071318508-1cdbab80d002"),
    items: pizzaItems,
  },
  {
    id: "pasta",
    label: "Pasta",
    subtitle: "Hausgemacht",
    image: img("photo-1551183053-bf91a1d81141"),
    items: [
      { id: "spaghetti-napoli", name: "Spaghetti Napoli", description: "Tomatensauce und Basilikum", price: 11.8 },
      { id: "aglio-olio", name: "Spaghetti Aglio Olio", description: "Knoblauch, Peperoncini, Olivenöl", price: 11.8 },
      { id: "penne-arrabbiata", name: "Penne Arrabbiata", description: "Tomaten, Zwiebeln, Knoblauch, Chili", price: 12.9 },
      { id: "gnocchi-gorgonzola", name: "Gnocchi con Gorgonzola", description: "Hausgemachte Gnocchi mit Gorgonzola, Walnüssen und Rucola", price: 18.9 },
      { id: "spaghetti-scoglio", name: "Spaghetti allo Scoglio", description: "Mit Meeresfrüchten", price: 23.5 },
      { id: "carbonara", name: "Spaghetti alla Carbonara", description: "Ei, Guanciale, Pecorino", price: 14.9 },
      { id: "lasagne-bolognese", name: "Lasagne Bolognese", description: "Hackfleisch, Mozzarella, Tomatensauce", price: 15.9 },
      { id: "lasagne-vegetali", name: "Lasagne Vegetali", description: "Mit Gemüse", price: 18.8 },
      { id: "rigatoni-forno", name: "Rigatoni al Forno", description: "Überbacken mit Hackfleisch, Sahne und Erbsen", price: 15.9 },
      { id: "rigatoni-4formaggi", name: "Rigatoni 4 Formaggi", description: "Mit vier Käsesorten", price: 16.5 },
      { id: "tagliatelle-salmone", name: "Tagliatelle al Salmone", description: "Bandnudeln mit feinem Lachs und Sahne", price: 19.8 },
      { id: "spaghetti-casa", name: "Spaghetti a la Casa", description: "Mit Scampi und Tomaten", price: 24.5 },
      { id: "spaghetti-vongole", name: "Spaghetti Vongole", description: "Mit Venusmuscheln", price: 24.5 },
      { id: "spaghetti-bolognese", name: "Spaghetti Bolognese", description: "Mit Hackfleisch", price: 14.9 },
      { id: "pappardelle-porcini", name: "Pappardelle Porcini", description: "Steinpilze, Trüffel, Rucola, Parmesansplitter", price: 24.9 },
      { id: "tortellini-panna", name: "Tortellini Panna e Prosciutto", description: "Schinken, Erbsen, Pilze, Sahne", price: 15.5 },
    ],
  },
  {
    id: "carne",
    label: "Carne",
    subtitle: "Vom Lavastein",
    image: img("photo-1558030006-450675393462"),
    items: [
      { id: "ribeye", name: "Rib-Eye alla Griglia", description: "Auf Lavastein gegrillt, dazu Kartoffeln oder Grillgemüse", price: 38.9 },
      { id: "saltimbocca", name: "Saltimbocca Romana", description: "Kalbfleisch, Parmaschinken und Salbei", price: 29.8 },
      { id: "agnello", name: "Costolette di Agnello", description: "Lammkoteletts vom Lavastein", price: 38.5 },
      { id: "piccata", name: "Piccata Lombarda", description: "Kalbsmedaillons in Zitronensauce", price: 25.9 },
      { id: "tagliata", name: "Tagliata di Manzo", description: "Rinderfiletstreifen mit Rucola und Parmesan", price: 32.5 },
    ],
  },
  {
    id: "pesce",
    label: "Pesce",
    subtitle: "Vom Grill",
    image: img("photo-1467003909585-2f8a72700288"),
    items: [
      { id: "salmone-pepe", name: "Salmone al Pepe Rosa", description: "Lachssteak (200g) in würziger rosa Pfeffersauce mit Schalotten", price: 29.9 },
      { id: "salmone-griglia", name: "Salmone alla Griglia", description: "Lachssteak nach Ihrem Wunsch gegrillt", price: 28.5 },
      { id: "calamaretti-griglia", name: "Calamaretti alla Griglia", description: "Gegrillter Tintenfisch mit Kartoffeln und Gemüse", price: 28.5 },
      { id: "piatto-pesce", name: "Piatto di Pesce alla Griglia", description: "Diverse feine Fische, gegrillt oder frittiert", price: 38.9 },
      { id: "scampi-griglia", name: "Scampi alla Griglia", description: "Gegrillte Scampi", price: 34.9 },
      { id: "jumbo-scampi", name: "Jumbo Scampi", note: "1 kg", description: "Auf Rucolabouquet", price: 79.8 },
    ],
  },
  {
    id: "vegetariano",
    label: "Vegetariano",
    subtitle: "Vegetarisch",
    image: img("photo-1473093295043-cdd812d0e601"),
    items: [
      { id: "rigatoni-integrali", name: "Rigatoni Integrali Freschi", description: "Gegrilltes Gemüse, Tomaten und Pesto", price: 18.9 },
      { id: "carpaccio-scamorza", name: "Carpaccio di Scamorza", description: "Pinienkerne, Rucola, Tomaten, Artischocken, Sesamöl", price: 16.9 },
      { id: "ravioli-funghi", name: "Ravioli di Misto Funghi e Tartufo", description: "Aromatische Butter, Pilze, Chicorée, Parmesansplitter", price: 24.9 },
      { id: "tortellacci-branzino", name: "Tortellacci di Branzino", description: "Gefüllte Ravioli (Seewolf) mit Scampi", price: 25.5 },
      { id: "tagliatelle-melanzane", name: "Tagliatelle con Melanzane", description: "Kirschtomaten, Hüttenkäse, Auberginen, Minze", price: 19.8 },
    ],
  },
  {
    id: "dolce",
    label: "Dolce",
    subtitle: "Hausgemachte Desserts",
    image: img("photo-1571877227200-a0d98ea607e9"),
    items: [
      { id: "tiramisu", name: "Tiramisù", description: "Hausgemacht", price: 8.5 },
      { id: "panna-cotta", name: "Panna Cotta", description: "Hausgemacht", price: 8.5 },
      { id: "tortino", name: "Tortino", description: "Schokoladentörtchen", price: 8.5 },
      { id: "tartufo", name: "Tartufo Affogato al San Marzano", description: "Eine Kugel Schokoladeneis in Espresso", price: 8.5 },
      { id: "mascarpone-fragole", name: "Mascarpone alle Fragole", description: "Mascarponecreme mit frischen Erdbeeren", price: 8.9 },
      { id: "dessert-variazioni", name: "Dessert Variationen", note: "für 2+ Personen", description: "Hausgemachte Auswahl", price: 29.5 },
    ],
  },
];

/** Daily lunch menu (Mo–Fr), shown as a teaser + on the Speisekarte. */
export const lunchMenu: MenuItem[] = [
  { id: "lunch-pasta", name: "Pasta House Style", description: "mit Salat", price: 10.9 },
  { id: "lunch-pizza", name: "Pizza House Style", description: "mit Salat", price: 10.9 },
  { id: "lunch-carne", name: "Carne House Style", description: "mit Kartoffeln", price: 12.9 },
  { id: "lunch-pesce", name: "Pesce House Style", description: "mit Gemüse", price: 13.9 },
];

/** All pizzas, ready to be ordered. */
export const orderablePizzas: MenuItem[] = pizzaItems;

/** Every dish across all categories — used by the order form (order anything). */
export const allMenuItems: MenuItem[] = menu.flatMap((c) => c.items);

/** Look up any menu item by id (across all categories). */
export const getMenuItemById = (id: string): MenuItem | undefined =>
  allMenuItems.find((i) => i.id === id);

export const getPizzaById = (id: string): Pizza | undefined =>
  pizzas.find((p) => p.id === id);

export const formatPrice = (value: number): string =>
  new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency: "EUR",
  }).format(value);
