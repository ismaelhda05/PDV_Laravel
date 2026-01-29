export interface Category {
    id: number;
    nombre: string;
    products?: Product[];
}

export interface Product {
    id: number;
    nombre: string;
    precio: string | number;
    stock: number;
    descripcion: string;
    imagen_url?: string;
    category_id: number;
    category?: Category;
}
