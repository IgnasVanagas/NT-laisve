export const floors = [
  {
    number: 4,
    available: 3,
    total: 6,
    label: "Šeimos ramybė",
    apartments: [
      {
        id: "4A",
        number: "401",
        area: 70,
        rooms: 3,
        orientation: "Pietūs",
        status: "laisvas",
        price: "€246,000",
        shape: { x: 6, y: 10, width: 40, height: 30 }
      },
      {
        id: "4B",
        number: "402",
        area: 68,
        rooms: 3,
        orientation: "Rytai",
        status: "laisvas",
        price: "€239,000",
        shape: { x: 52, y: 10, width: 40, height: 30 }
      },
      {
        id: "4C",
        number: "403",
        area: 59,
        rooms: 2,
        orientation: "Vakarai",
        status: "rezervuotas",
        price: "€218,000",
        shape: { x: 6, y: 46, width: 38, height: 30 }
      },
      {
        id: "4D",
        number: "404",
        area: 52,
        rooms: 2,
        orientation: "Rytai",
        status: "laisvas",
        price: "€205,000",
        shape: { x: 50, y: 46, width: 42, height: 30 }
      }
    ]
  },
  {
    number: 3,
    available: 3,
    total: 6,
    label: "Ramus ritmas",
    apartments: [
      {
        id: "3A",
        number: "301",
        area: 69,
        rooms: 3,
        orientation: "Pietūs",
        status: "laisvas",
        price: "€238,000",
        shape: { x: 6, y: 10, width: 40, height: 30 }
      },
      {
        id: "3B",
        number: "302",
        area: 66,
        rooms: 3,
        orientation: "Rytai",
        status: "laisvas",
        price: "€229,000",
        shape: { x: 52, y: 10, width: 40, height: 30 }
      },
      {
        id: "3C",
        number: "303",
        area: 58,
        rooms: 2,
        orientation: "Vakarai",
        status: "rezervuotas",
        price: "€208,000",
        shape: { x: 6, y: 46, width: 38, height: 30 }
      },
      {
        id: "3D",
        number: "304",
        area: 51,
        rooms: 2,
        orientation: "Rytai",
        status: "laisvas",
        price: "€199,000",
        shape: { x: 50, y: 46, width: 42, height: 30 }
      }
    ]
  },
  {
    number: 2,
    available: 4,
    total: 6,
    label: "Arčiau parko",
    apartments: [
      {
        id: "2A",
        number: "201",
        area: 68,
        rooms: 3,
        orientation: "Pietūs",
        status: "laisvas",
        price: "€232,000",
        shape: { x: 6, y: 10, width: 40, height: 30 }
      },
      {
        id: "2B",
        number: "202",
        area: 64,
        rooms: 3,
        orientation: "Rytai",
        status: "laisvas",
        price: "€224,000",
        shape: { x: 52, y: 10, width: 40, height: 30 }
      },
      {
        id: "2C",
        number: "203",
        area: 57,
        rooms: 2,
        orientation: "Vakarai",
        status: "laisvas",
        price: "€204,000",
        shape: { x: 6, y: 46, width: 38, height: 30 }
      },
      {
        id: "2D",
        number: "204",
        area: 50,
        rooms: 2,
        orientation: "Rytai",
        status: "laisvas",
        price: "€192,000",
        shape: { x: 50, y: 46, width: 42, height: 30 }
      }
    ]
  },
  {
    number: 1,
    available: 3,
    total: 6,
    label: "Pirmas aukštas",
    apartments: [
      {
        id: "1A",
        number: "101",
        area: 66,
        rooms: 3,
        orientation: "Pietūs",
        status: "laisvas",
        price: "€226,000",
        shape: { x: 6, y: 10, width: 40, height: 30 }
      },
      {
        id: "1B",
        number: "102",
        area: 63,
        rooms: 3,
        orientation: "Rytai",
        status: "laisvas",
        price: "€218,000",
        shape: { x: 52, y: 10, width: 40, height: 30 }
      },
      {
        id: "1C",
        number: "103",
        area: 56,
        rooms: 2,
        orientation: "Vakarai",
        status: "rezervuotas",
        price: "€198,000",
        shape: { x: 6, y: 46, width: 38, height: 30 }
      },
      {
        id: "1D",
        number: "104",
        area: 49,
        rooms: 2,
        orientation: "Rytai",
        status: "laisvas",
        price: "€186,000",
        shape: { x: 50, y: 46, width: 42, height: 30 }
      }
    ]
  }
];

export const highlights = [
  { title: "A++ energinė klasė", value: "Energijos taupymas ir komfortas visus metus." },
  { title: "94% dienos šviesos", value: "Panoraminiai langai ir aukštos lubos." },
  { title: "2025 IV ketv.", value: "Planuojama statybų pabaiga ir raktų perdavimas." }
];

export const galleryItems = [
  { title: "Fasado detalė", tag: "Architektūra" },
  { title: "Lobby su recepcija", tag: "Interjeras" },
  { title: "Stogo terasa", tag: "Privati erdvė" },
  { title: "Augalijos zonos", tag: "Kraštovaizdis" },
  { title: "Panoraminiai langai", tag: "Vaizdai" },
  { title: "Sporto erdvė", tag: "Gyvenimo ritmas" }
];

export const nearby = [
  { name: "Senamiestis", time: "5 min", type: "pėsčiomis" },
  { name: "Viešasis transportas", time: "2 min", type: "stotelė" },
  { name: "Upės pasivaikščiojimo trasa", time: "3 min", type: "gamta" },
  { name: "Restoranai", time: "6 min", type: "maistas" }
];
