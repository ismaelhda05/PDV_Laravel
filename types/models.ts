export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface Category {
  id: number;
  nombre: string;
  productos_count?: number;
  created_at?: string;
  updated_at?: string;
}

export interface Product {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  categoria_id: number;
  imagen_url?: string;
  categoria?: Category;
  created_at?: string;
  updated_at?: string;
}

export interface SaleItem {
  id: number;
  sale_id: number;
  product_id: number;
  cantidad: number;
  precio_unitario: number;
  subtotal: number;
  product?: Product;
  created_at?: string;
  updated_at?: string;
}

export interface Sale {
  id: number;
  fecha: string;
  total: number;
  items: SaleItem[];
  user_id?: number;
  user?: User;
  created_at?: string;
  updated_at?: string;
}

export interface SaleData {
  items: {
    product_id: number;
    cantidad: number;
    precio_unitario: number;
  }[];
}

export interface ApiResponse<T> {
  status: 'success' | 'error';
  data?: T;
  mensaje?: string;
}
