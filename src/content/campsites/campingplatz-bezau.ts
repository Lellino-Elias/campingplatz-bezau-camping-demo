import type { CampsiteConfig } from "../types";

const IMG = "/campsites/campingplatz-bezau";

const campingplatzBezau: CampsiteConfig = {
  name: "Campingplatz Bezau",
  shortName: "Bezau",
  slug: "campingplatz-bezau",
  ort: "Bezau",
  region: "Vorarlberg",
  brandKind: "Camping",
  regionLong: "Bregenzerwald · Vorarlberg · Österreich",

  heroVariant: "center",

  claim: "Dein Platz am Ufer der Bregenzerach",
  claimEmphasis: "am Ufer der Bregenzerach",
  emailDetail: "euer Platz gleich neben dem beheizten Freibad",
  intro:
    "Ein gepflegter, familiär geführter Campingplatz am Ufer der Bregenzerach — einen Kilometer außerhalb von Bezau, mit beheiztem Freibad gleich nebenan und dem ganzen Bregenzerwald als Wanderrevier vor deiner Tür.",

  logo: { src: `${IMG}/logo-1969c9e7e7.png`, alt: "Campingplatz Bezau" },

  statement: {
    text: "Saftige Wiesen, ein eindrucksvolles Bergpanorama und die Ache, die durch den Bregenzerwald rauscht — viel mehr braucht ein Campingtag nicht.",
    emphasis: "eindrucksvolles Bergpanorama",
  },

  pillars: [
    {
      title: "Am Ufer der Bregenzerach",
      text: "Direkt an der Bregenzerach gelegen, einen Kilometer außerhalb von Bezau — das Rauschen des Wassers immer als Begleiter.",
      image: { src: `${IMG}/gallery-c247d79993.webp`, alt: "Die klare Bregenzerach mit Felsufern und Bergblick im Bregenzerwald" },
    },
    {
      title: "Bergpanorama ringsum",
      text: "Das eindrucksvolle Bergpanorama des Bregenzerwaldes rahmt den Platz auf allen Seiten ein.",
      image: { src: `${IMG}/gallery-dd2504b428.webp`, alt: "Zelte auf der Campingwiese vor markanter Felswand des Bregenzerwaldes" },
    },
    {
      title: "Saftige Wiesen zum Campen",
      text: "Ebene, saftig grüne Plätze für Zelt und Wohnwagen — viel Raum und ringsum das Grün des Tales.",
      image: { src: `${IMG}/gallery-7c3f6c20a0.webp`, alt: "Wohnwagen auf grüner Hangwiese mit Bergpanorama des Bregenzerwaldes" },
    },
  ],

  usps: [
    "Beheiztes Freibad nebenan",
    "Direkt an der Bregenzerach",
    "Ganzjährig geöffnet",
    "WLAN am ganzen Platz",
    "Hunde willkommen",
    "Bregenzerwald Gäste-Card",
  ],

  trust: {
    heading: "Klein, gepflegt und mittendrin im Bregenzerwald",
    headingEmphasis: "mittendrin",
    intro:
      "Rund 45 Stellplätze, seit Jahren in Familienhand und das ganze Jahr über geöffnet: ein ruhiger Platz am Wasser mit kurzen Wegen ins Dorf, ins Freibad und hinaus in die Wanderberge des Bregenzerwaldes.",
  },

  awards: [],

  hero: {
    aerial: { src: `${IMG}/gallery-960d1052b7.webp`, alt: "Sonniger Morgen mit Wohnwagen und Zelt auf der Campingwiese in Bezau" },
  },

  camping: {
    heading: "Camping auf der Wiese in Bezau",
    intro:
      "Ebene Wiesenstellplätze, befestigte Plätze für Wohnmobile und alles, was ein unkomplizierter Campingtag braucht — ruhig gelegen, einen Kilometer außerhalb des Dorfes.",
    features: [
      {
        title: "Ruhig am Ortsrand",
        text: "Einen Kilometer außerhalb von Bezau — ruhig gelegen und doch in wenigen Minuten zu Fuß im Dorf.",
        image: { src: `${IMG}/gallery-72e927bb66.webp`, alt: "Ruhige asphaltierte Zufahrt mit Stellplätzen und Bäumen am Campingplatz Bezau" },
      },
      {
        title: "Plätze für Wohnmobile",
        text: "Für Wohnmobile gibt es eine begrenzte Anzahl befestigter Stellplätze mit Stromanschluss am Platz.",
        image: { src: `${IMG}/gallery-19cc2a74c0.webp`, alt: "Befestigte Wohnmobil-Stellplätze zwischen Birken" },
      },
      {
        title: "Neu errichtete Sanitäranlagen",
        text: "Die Sanitäranlagen wurden 1995 vollständig neu errichtet — dazu eine Waschmaschine und Trockenräume am Platz.",
        image: { src: `${IMG}/gallery-c1427e787b.webp`, alt: "Helle, geflieste Sanitäranlagen mit Waschbecken am Campingplatz Bezau" },
      },
    ],
  },

  anreise: {
    heading: "Dein Weg in den Bregenzerwald",
    modes: [
      { title: "Mit dem Auto", text: "Über die A14 bis Dornbirn, dann auf der Bregenzerwaldstraße (L200) rund 30 Minuten nach Bezau — Ach 206." },
      { title: "Mit Bahn & Bus", text: "Bahnhof Dornbirn oder Bregenz, weiter mit dem Landbus Bregenzerwald bis Bezau." },
      { title: "Flughäfen", text: "Friedrichshafen rund eine Stunde, Zürich und Innsbruck jeweils etwa zwei Stunden entfernt." },
    ],
  },

  galerie: {
    heading: "Ein Rundgang über den Platz",
    headingEmphasis: "Rundgang",
    intro: "Vom Stellplatz bis zum Waschhaus — ein paar Eindrücke vom Campingplatz Bezau.",
    tag: "Bregenzerwald · Vorarlberg",
    moreCount: 10,
    images: [
      { src: `${IMG}/gallery-d1a7e348c0.webp`, alt: "Abendstimmung über den Stellplätzen mit Wohnwagen und Bergpanorama" },
      { src: `${IMG}/gallery-d55a5ceb30.webp`, alt: "Überdachter Innenbereich mit Blick auf die Stellplätze" },
      { src: `${IMG}/gallery-813481d3e5.webp`, alt: "Gepflegte Waschräume mit Einzelwaschplätzen" },
    ],
  },

  booking: {
    heading: "Reservier deinen Platz in Bezau",
    headingEmphasis: "in Bezau",
    intro: "Sag uns Zeitraum und Ausstattung — Familie Albrecht meldet sich persönlich mit deiner Verfügbarkeit.",
    pricesArePlaceholder: false,
    priceNote:
      "Richtpreis pro Nacht: Standplatz + 2 Erwachsene (je € 8) — zzgl. Kurtaxe € 2,90 je Erwachsene und Strom € 0,80 je kW. Kind 3–13 Jahre € 5,80, bis 3 Jahre und Hunde frei. Preise Sommer 2026 (01.04.–30.09.).",
    highlight: {
      title: "Gäste-Card inklusive",
      text: "Ab drei Nächten (01.05.–31.10.) gibt es die Bregenzerwald Gäste-Card mit gratis Bergbahnen, Bädern und Bussen.",
    },
    categories: [
      { id: "zelt", label: "Zeltplatz", perNight: 25.7, perExtraGuest: 8 },
      { id: "stellplatz", label: "Wohnwagen & Wohnmobil", perNight: 27.4, perExtraGuest: 8 },
      { id: "komfort", label: "Großes Gespann", perNight: 29.2, perExtraGuest: 8 },
    ],
  },

  kontakt: {
    coords: { lat: 47.380819, lng: 9.889066 },
    tel: "+43 664 3878055",
    telHref: "tel:+436643878055",
    mail: "info@campingplatz-bezau.at",
    adresse: "Ach 206 · 6870 Bezau · Vorarlberg",
  },

  languages: ["DE"],

  nav: [
    { label: "Camping", href: "#camping" },
    { label: "Eindrücke", href: "#galerie" },
    { label: "Preise & Anreise", href: "#booking", children: [
      { label: "Preise", href: "#booking" },
      { label: "Anreise", href: "#anreise" },
    ]},
    { label: "Kontakt", href: "#kontakt" },
  ],
};

export default campingplatzBezau;
