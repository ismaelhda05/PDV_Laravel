export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio_unitario: number;
  stock: number;
  categoria: string;
  imagen_url?: string;
}

export interface ProductForm {
  nombre: string;
  precio: string;
  stock_inicial: string;
  categoria: string;
  descripcion: string;
  imagen_url: string;
}
