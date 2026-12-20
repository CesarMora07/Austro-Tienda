export interface taller {
  id: number;
  imagen: string;
  nombre: string;
  ciudad: string;
  especialidad: string;
  especialidadSlug: string;
  descripcion: string;
  horario: string;
  direccion: string;
  telefono: string;
}

export const categoriasTalleres = [
  { nombre: "Produccion de objetos con barro y ceramica", slug: "produccion-de-objetos-con-barro-y-ceramica" },
  { nombre: "Produccion de ropa con tejido manual", slug: "produccion-de-ropa-con-tejido-manual" },
  { nombre: "Produccion de dulces artesanales locales", slug: "produccion-de-dulces-artesanales-locales" },
];

export const talleres: taller[] = [
  {
    id: 20,
    imagen: "/img/ceramica.webp",
    nombre: "Taller de alferiria",
    ciudad: "Sigsig",
    especialidad: "Produccion de objetos con barro y ceramica",
    especialidadSlug: "produccion-de-objetos-con-barro-y-ceramica",
    descripcion: "Taller familiar dedicado a la elaboración tradicional de ollas, jarrones y figuras decorativas en barro cocido a mano.",
    horario: "Lunes a Sábado, 09:00 - 17:00",
    direccion: "Calle Principal y El Rocío, Sigsig",
    telefono: "099 123 4567",
  },
  {
    id: 21,
    imagen: "/img/textiles.webp",
    nombre: "Taller de textiles",
    ciudad: "Chordeleg",
    especialidad: "Produccion de ropa con tejido manual",
    especialidadSlug: "produccion-de-ropa-con-tejido-manual",
    descripcion: "Artesanos dedicados al tejido manual en lana y algodón, creando ponchos, bufandas y prendas típicas con diseños tradicionales.",
    horario: "Lunes a Viernes, 08:30 - 16:30",
    direccion: "Av. 15 de Abril y Juan B. Cobos, Chordeleg",
    telefono: "098 765 4321",
  },
  {
    id: 22,
    imagen: "/img/gastronomia.webp",
    nombre: "Taller de gastronomia",
    ciudad: "Cuenca",
    especialidad: "Produccion de dulces artesanales locales",
    especialidadSlug: "produccion-de-dulces-artesanales-locales",
    descripcion: "Elaboración artesanal de dulces típicos cuencanos como roscas, suspiros, quesadillas y conservas con recetas tradicionales.",
    horario: "Martes a Domingo, 09:00 - 18:00",
    direccion: "Calle Larga y Hermano Miguel, Cuenca",
    telefono: "099 888 7766",
  },
];

export const categoria = Array.from(
  new Map(
    talleres.map((p) => [p.especialidadSlug, { nombre: p.especialidad, slug: p.especialidadSlug }])
  ).values()
);