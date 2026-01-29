export const mockProducts = [
  {
    id: 1,
    nombre: "Coca Cola 600ml",
    descripcion: "Refresco carbonatado",
    precio_unitario: 18.50,
    stock: 50,
    categoria: "Bebidas"
  },
  {
    id: 2,
    nombre: "Sabritas Original 45g",
    descripcion: "Papas fritas saladas",
    precio_unitario: 15.00,
    stock: 30,
    categoria: "Snacks"
  },
  {
    id: 3,
    nombre: "Chocolate Milky Way",
    descripcion: "Chocolate con caramelo",
    precio_unitario: 12.00,
    stock: 25,
    categoria: "Dulces"
  }
];

export const mockSales = [
  {
    id: 1,
    fecha: '2025-03-09',
    email: 'cliente1@email.com',
    total: 13899.98,
    items: [
      {
        id: 1,
        nombre: 'Laptop HP Pavilion',
        cantidad: 1,
        precio_unitario: 12999.99,
        descuento: 0
      },
      {
        id: 3,
        nombre: 'Teclado Mecánico',
        cantidad: 1,
        precio_unitario: 899.99,
        descuento: 0
      }
    ]
  },
  {
    id: 2,
    fecha: '2025-03-09',
    email: 'cliente2@email.com',
    total: 3299.98,
    items: [
      {
        id: 2,
        nombre: 'Monitor Samsung 24"',
        cantidad: 1,
        precio_unitario: 2999.99,
        descuento: 0
      },
      {
        id: 4,
        nombre: 'Mouse Inalámbrico',
        cantidad: 1,
        precio_unitario: 299.99,
        descuento: 0
      }
    ]
  },
  {
    id: 3,
    fecha: '2025-03-09',
    email: 'cliente3@email.com',
    total: 1599.98,
    items: [
      {
        id: 5,
        nombre: 'Audífonos Bluetooth',
        cantidad: 2,
        precio_unitario: 799.99,
        descuento: 0
      }
    ]
  }
];

export const mockCategories = [
  {
    id: 1,
    nombre: "Bebidas",
    descripcion: "Refrescos, aguas, bebidas energéticas",
    cantidad_productos: 15
  },
  {
    id: 2,
    nombre: "Snacks",
    descripcion: "Botanas, papas fritas, frituras",
    cantidad_productos: 12
  },
  {
    id: 3,
    nombre: "Dulces",
    descripcion: "Chocolates, caramelos, gomitas",
    cantidad_productos: 20
  },
  {
    id: 4,
    nombre: "Abarrotes",
    descripcion: "Productos básicos, enlatados, granos",
    cantidad_productos: 25
  },
  {
    id: 5,
    nombre: "Lácteos",
    descripcion: "Leche, quesos, yogurt",
    cantidad_productos: 8
  }
];
