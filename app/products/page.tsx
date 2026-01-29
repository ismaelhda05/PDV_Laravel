'use client';

import { useEffect, useState } from 'react';
import { API_ENDPOINTS, getApiUrl } from '@/constants/api';
import { Category, Product } from '@/types';

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(API_ENDPOINTS.CATEGORIES);
                const data = await response.json();
                if (data.status === 'success') {
                    setCategories(data.data);
                }
            } catch (err) {
                setError('Error al cargar las categorías');
            }
        };

        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true);
                const url = selectedCategory
                    ? getApiUrl(API_ENDPOINTS.PRODUCTS_BY_CATEGORY, { categoryId: selectedCategory })
                    : API_ENDPOINTS.PRODUCTS;
                
                const response = await fetch(url);
                const data = await response.json();
                if (data.status === 'success') {
                    setProducts(data.data);
                }
            } catch (err) {
                setError('Error al cargar los productos');
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [selectedCategory]);

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Productos</h1>
            
            {/* Filtro de categorías */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                    Filtrar por categoría
                </label>
                <select
                    className="block w-full p-2 border border-gray-300 rounded-md"
                    value={selectedCategory || ''}
                    onChange={(e) => setSelectedCategory(e.target.value ? Number(e.target.value) : null)}
                >
                    <option value="">Todas las categorías</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>
                            {category.nombre}
                        </option>
                    ))}
                </select>
            </div>

            {/* Botón de Alta de producto */}
            <div className="mb-6">
                <button
                    className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                    onClick={() => {/* Implementar lógica de alta */}}
                >
                    Alta de producto
                </button>
            </div>

            {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                    {error}
                </div>
            )}

            {loading ? (
                <div className="text-center">Cargando productos...</div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                        >
                            {product.imagen_url && (
                                <img
                                    src={product.imagen_url}
                                    alt={product.nombre}
                                    className="w-full h-48 object-cover rounded-md mb-4"
                                />
                            )}
                            <h3 className="text-lg font-semibold mb-2">{product.nombre}</h3>
                            <p className="text-gray-600 mb-2">{product.descripcion}</p>
                            <div className="flex justify-between items-center">
                                <span className="text-lg font-bold text-blue-600">
                                    ${Number(product.precio).toFixed(2)}
                                </span>
                                <span className="text-sm text-gray-500">
                                    Stock: {product.stock}
                                </span>
                            </div>
                            {product.category && (
                                <span className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mt-2">
                                    {product.category.nombre}
                                </span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
