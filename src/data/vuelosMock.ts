export interface Vuelo {
  id: string;
  aerolinea: string;
  aerolineaLogo: string;
  origen: string;
  destino: string;
  precio: number;
  escalas: number;
  duracion: string;
  imagen: string;
  fechaIda: string;
  pasajerosDisponibles: number;
  destacado: boolean;
}

export interface FiltrosBusqueda {
  origen: string;
  destino: string;
  fechaIda: string;
  pasajeros: number;
}

export const vuelosMock: Vuelo[] = [
  {
    id: "vuelo-1",
    aerolinea: "Nippon Air",
    aerolineaLogo: "🇯🇵",
    origen: "Ciudad de México",
    destino: "Kyoto, Japón",
    precio: 850,
    escalas: 1,
    duracion: "14h 30m",
    imagen: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200",
    fechaIda: "2026-06-15",
    pasajerosDisponibles: 8,
    destacado: true,
  },
  {
    id: "vuelo-2",
    aerolinea: "Aero Aegean",
    aerolineaLogo: "🇬🇷",
    origen: "Madrid",
    destino: "Santorini, Grecia",
    precio: 620,
    escalas: 1,
    duracion: "10h 15m",
    imagen: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=1200",
    fechaIda: "2026-06-18",
    pasajerosDisponibles: 5,
    destacado: true,
  },
  {
    id: "vuelo-3",
    aerolinea: "Pacific Airways",
    aerolineaLogo: "🏝️",
    origen: "Los Ángeles",
    destino: "Bora Bora, Polinesia Francesa",
    precio: 1200,
    escalas: 2,
    duracion: "18h 45m",
    imagen: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200",
    fechaIda: "2026-06-20",
    pasajerosDisponibles: 4,
    destacado: true,
  },
  {
    id: "vuelo-4",
    aerolinea: "Swiss Flyer",
    aerolineaLogo: "🇨🇭",
    origen: "Barcelona",
    destino: "Alpes Suizos, Suiza",
    precio: 750,
    escalas: 0,
    duracion: "8h 10m",
    imagen: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1200",
    fechaIda: "2026-06-22",
    pasajerosDisponibles: 12,
    destacado: true,
  },
  {
    id: "vuelo-5",
    aerolinea: "Liberty Jet",
    aerolineaLogo: "🇺🇸",
    origen: "Ciudad de México",
    destino: "Nueva York, EE. UU.",
    precio: 340,
    escalas: 0,
    duracion: "3h 15m",
    imagen: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=1200",
    fechaIda: "2026-06-10",
    pasajerosDisponibles: 18,
    destacado: false,
  },
  {
    id: "vuelo-6",
    aerolinea: "Alitalia Express",
    aerolineaLogo: "🇮🇹",
    origen: "Madrid",
    destino: "Roma, Italia",
    precio: 590,
    escalas: 1,
    duracion: "9h 30m",
    imagen: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1200",
    fechaIda: "2026-06-12",
    pasajerosDisponibles: 6,
    destacado: false,
  },
  {
    id: "vuelo-7",
    aerolinea: "Aeroméxico",
    aerolineaLogo: "🇲🇽",
    origen: "Ciudad de México",
    destino: "Cancún, México",
    precio: 190,
    escalas: 0,
    duracion: "2h 15m",
    imagen: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=1200",
    fechaIda: "2026-06-12",
    pasajerosDisponibles: 14,
    destacado: true,
  },
  {
    id: "vuelo-8",
    aerolinea: "Volaris",
    aerolineaLogo: "🇲🇽",
    origen: "Monterrey",
    destino: "Oaxaca, México",
    precio: 150,
    escalas: 0,
    duracion: "1h 45m",
    imagen: "https://images.unsplash.com/photo-1518638150340-f706e86654de?auto=format&fit=crop&w=800&q=80",
    fechaIda: "2026-06-14",
    pasajerosDisponibles: 9,
    destacado: true,
  },
  {
    id: "vuelo-9",
    aerolinea: "Viva Aerobus",
    aerolineaLogo: "🇲🇽",
    origen: "Guadalajara",
    destino: "Los Cabos, México",
    precio: 175,
    escalas: 0,
    duracion: "1h 50m",
    imagen: "https://images.unsplash.com/photo-1516815231560-8f41ec531527?q=80&w=1200",
    fechaIda: "2026-06-16",
    pasajerosDisponibles: 11,
    destacado: true,
  },
  {
    id: "vuelo-10",
    aerolinea: "Aeroméxico",
    aerolineaLogo: "🇲🇽",
    origen: "Ciudad de México",
    destino: "Riviera Maya, México",
    precio: 210,
    escalas: 1,
    duracion: "3h 10m",
    imagen: "https://images.unsplash.com/photo-1552074284-5e88ef1aef18?q=80&w=1200",
    fechaIda: "2026-06-20",
    pasajerosDisponibles: 6,
    destacado: false,
  },
];
