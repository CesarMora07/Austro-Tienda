export interface producto {
    id: number
    categoria: string
    categoriaSlug: string
    nombre: string
    descripcion: string
    precio: number
    imagen: string
    fondo: string
}

export const categoriasMenu = [
  { nombre: "Textiles", slug: "textiles" },
  { nombre: "Joyería", slug: "joyeria" },
  { nombre: "Cerámica", slug: "ceramica" },
  { nombre: "Gastronomía", slug: "gastronomia" },
  { nombre: "Accesorios", slug: "accesorios" },
];

export const productos = [
  
  {
    id: 1,
    categoria: "Sombreros",
    categoriaSlug: "sombrero",
    nombre: "Sombrero de paja toquilla",
    descripcion: "Tejido a mano en Sígsig. Fresco, liviano y enrollable.",
    precio: 45.00,
    imagen: "/img/inicio/sombrero.svg",
    fondo: "#F3E5C8"
  },
  {
    id: 2,
    categoria: "Cerámica",
    categoriaSlug: "ceramica",
    nombre: "Jarrón de cerámica",
    descripcion: "Cerámica esmaltada con motivos cañaris, hecha en Cuenca.",
    precio: 28.50,
    imagen: "/img/inicio/jarron.svg",
    fondo: "#E3ECEA"
  },
  {
    id: 3,
    categoria: "Joyería",
    categoriaSlug: "joyeria",
    nombre: "Aretes de filigrana",
    descripcion: "Plata 950 trabajada hilo por hilo en Chordeleg.",
    precio: 35.00,
    imagen: "/img/inicio/aretes.svg",
    fondo: "#EFEBF5"
  },
  {
    id: 4,
    categoria: "Textiles",
    categoriaSlug: "textiles",
    nombre: "Macana de Gualaceo",
    descripcion: "Chal tejido con la técnica ancestral del ikat.",
    precio: 60.00,
    imagen: "/img/inicio/macana.svg",
    fondo: "#F5E7E4"
  },
  {
    id: 5,
    categoria: "Cerámica",
    categoriaSlug: "ceramica",
    nombre: "Taza de barro",
    descripcion: "Ideal para el café de la mañana o un agua de pítimas.",
    precio: 8.75,
    imagen: "/img/inicio/taza.svg",
    fondo: "#F2E4C8"
  },
  {
    id: 6,
    categoria: "Accesorios",
    categoriaSlug: "accesorios",
    nombre: "Bolso de paja",
    descripcion: "Bolso tejido, resistente y perfecto para el mercado.",
    precio: 22.00,
    imagen: "/img/inicio/bolso.svg",
    fondo: "#E9EFE4"
  },

  // --- Pantalla productos---
  {
    id: 7,
    categoria: "Gastronomía", 
    categoriaSlug: "gastronomia",
    nombre: "Dulces de Corpus Christi",
    descripcion: "Caja surtida de quesadillas, roscas y suspiros tradicionales de Cuenca.",
    precio: 12.00,
    imagen: "/img/productos/dulces.jpg",
    fondo: "#FCE4C8"
  },
  {
    id: 8,
    categoria: "Textiles",
    categoriaSlug: "textiles",
    nombre: "Poncho de lana de oveja",
    descripcion: "Tejido artesanalmente en telar tradicional, abrigado y duradero.",
    precio: 55.00,
    imagen: "/img/productos/poncho.jpg",
    fondo: "#E3ECEA"
  },
  {
    id: 9,
    categoria: "Accesorios",
    categoriaSlug: "accesorios",
    nombre: "Cinturón bordado",
    descripcion: "Bordado floral a mano inspirado en la vestimenta de la chola cuencana.",
    precio: 18.50,
    imagen: "/img/productos/cinturon.jpg",
    fondo: "#F5E7E4"
  },
  {
    id: 10,
    categoria: "Textiles",
    categoriaSlug: "textiles",
    nombre: "Bufanda de lana merino",
    descripcion: "Tejida a mano en telar de pedal en Gualaceo, suave y térmica.",
    precio: 26.00,
    imagen: "/img/productos/bufanda.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 11,
    categoria: "Textiles",
    categoriaSlug: "textiles",
    nombre: "Tapiz de fibra de cabuya",
    descripcion: "Elaborado con fibra natural teñida con tintes orgánicos en Azuay.",
    precio: 38.00,
    imagen: "/img/productos/tapiz.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 12,
    categoria: "Accesorios",
    categoriaSlug: "accesorios",
    nombre: "Cartera tejida en paja",
    descripcion: "Trenzado fino hecho en Sígsig, ideal para uso diario o salidas.",
    precio: 24.50,
    imagen: "/img/productos/cartera.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 13,
    categoria: "Accesorios",
    categoriaSlug: "accesorios",
    nombre: "Pulsera de cuero repujado",
    descripcion: "Cuero trabajado con motivos geométricos en talleres de Cuenca.",
    precio: 14.00,
    imagen: "/img/productos/pulsera.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 14,
    categoria: "Joyería",
    categoriaSlug: "joyeria",
    nombre: "Dije de plata con piedra",
    descripcion: "Plata 950 engastada a mano por joyeros de Cañar.",
    precio: 32.00,
    imagen: "/img/productos/dije.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 15,
    categoria: "Joyería",
    categoriaSlug: "joyeria",
    nombre: "Anillo de filigrana fina",
    descripcion: "Elaborado con plata en bruto trabajado artesanalmente en Chordeleg.",
    precio: 29.00,
    imagen: "/img/productos/anillo.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 16,
    categoria: "Joyería",
    categoriaSlug: "joyeria",
    nombre: "Collar de plata y tagua",
    descripcion: "Combinación de plata 950 y tagua torneada con acabado pulido.",
    precio: 40.00,
    imagen: "/img/productos/collar.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 17,
    categoria: "Cerámica",
    categoriaSlug: "ceramica",
    nombre: "Plato decorativo cuencano",
    descripcion: "Cerámica pintada a mano con detalles tradicionales de Cuenca.",
    precio: 19.50,
    imagen: "/img/productos/plato.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 18,
    categoria: "Cerámica",
    categoriaSlug: "ceramica",
    nombre: "Maceta de barro esmaltado",
    descripcion: "Pieza de barro con esmalte brillante, ideal para interiores.",
    precio: 16.00,
    imagen: "/img/productos/maceta.jpeg",
    fondo: "#F5E7E4"
  },
  {
    id: 19,
    categoria: "Textiles",
    categoriaSlug: "textiles",
    nombre: "Cobija tejida en telar",
    descripcion: "Tejido grueso y abrigado de lana, perfecto para el clima frío.",
    precio: 64.00,
    imagen: "/img/productos/cobija.jpeg",
    fondo: "#F5E7E4"
  },
];

export const categoria = Array.from(
  new Map (
    productos.map((p)=>[p.categoriaSlug, {nombre: p.categoria, slug: p.categoriaSlug}])
  ).values()
);