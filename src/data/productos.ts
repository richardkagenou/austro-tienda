export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
  imagen: string;
  descripcion: string;
}

export const productos: Producto[] = [
  {
    id: 1,
    nombre: "Poncho de Lana de Oveja",
    precio: 45.00,
    categoria: "Textiles",
    imagen: "/poncho.svg",
    descripcion: "Tejido artesanalmente en telar tradicional del Azuay."
  },
  {
    id: 2,
    nombre: "Sombrero de Paja Toquilla",
    precio: 60.00,
    categoria: "Sombrerería",
    imagen: "/sombrero.svg",
    descripcion: "Tejido fino a mano, Patrimonio Cultural Inmaterial."
  },
  {
    id: 3,
    nombre: "Bolso Tejido Andino",
    precio: 28.50,
    categoria: "Textiles",
    imagen: "/bolso.svg",
    descripcion: "Bolso resistente con diseños geométricos tradicionales."
  },
  // --- 3 PRODUCTOS NUEVOS ---
  {
    id: 4,
    nombre: "Aretes de Filigrana Chordeleg",
    precio: 32.00,
    categoria: "Joyería", // Categoría nueva
    imagen: "/aretes.svg",
    descripcion: "Elaborados a mano con hilos finos de plata por artesanos de Chordeleg."
  },
  {
    id: 5,
    nombre: "Jarrón de Barro Negro",
    precio: 24.00,
    categoria: "Cerámica", // Categoría nueva
    imagen: "/jarron.svg",
    descripcion: "Pieza decorativa bruñida a mano con técnicas ancestrales."
  },
  {
    id: 6,
    nombre: "Taza de Cerámica Esmaltada",
    precio: 12.00,
    categoria: "Cerámica", // Categoría nueva
    imagen: "/taza.svg",
    descripcion: "Ideal para café pasado, pintada a mano con motivos del Austro."
  }
];