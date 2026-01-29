import { API_ENDPOINTS, getApiUrl } from '../constants/api';
import { Category, Product, Sale, User } from '../types/models';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface SaleData {
    products: Array<{
        id: number;
        quantity: number;
    }>;
    client_email?: string;
}

interface ProductForm {
    nombre: string;
    precio: number;
    stock: number;
    category_id: number;
    descripcion: string;
    imagen?: File;
}

interface CategoryForm {
    nombre: string;
}

interface CategoryData {
    id?: number;
    nombre: string;
}

interface ApiResponseType<T = any> {
    status: 'success' | 'error';
    mensaje: string;
    data?: T;
}

class ApiService {
    private token: string | null = null;

    constructor() {
        this.loadToken();
    }

    private async loadToken() {
        try {
            this.token = await AsyncStorage.getItem('token');
        } catch (error) {
            console.error('Error loading auth token:', error);
        }
    }

    private async saveToken(token: string) {
        try {
            await AsyncStorage.setItem('token', token);
            this.token = token;
        } catch (error) {
            console.error('Error saving auth token:', error);
        }
    }

    private async removeToken() {
        try {
            await AsyncStorage.removeItem('token');
            this.token = null;
        } catch (error) {
            console.error('Error removing auth token:', error);
        }
    }

    private async request<T>(endpoint: string, options: RequestInit = {}): Promise<ApiResponseType<T>> {
        try {
            const headers: HeadersInit = {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            };

            console.log('Enviando solicitud a:', endpoint, {
                ...options,
                headers,
            });

            const response = await fetch(endpoint, {
                ...options,
                headers,
            });

            if (!response.ok) {
                console.error('Error de respuesta:', response.status, response.statusText);
                throw new Error(`Error del servidor: ${response.status}`);
            }

            const data = await response.json();
            console.log('Respuesta recibida:', data);
            return data as ApiResponseType<T>;
        } catch (error) {
            console.error('Error en la solicitud:', error);
            return {
                status: 'error',
                mensaje: 'Error en la solicitud: ' + (error instanceof Error ? error.message : 'Error desconocido'),
                data: undefined
            };
        }
    }

    // Auth methods
    async login(email: string, password: string): Promise<ApiResponseType<{ token: string; user: User }>> {
        return this.request(`${getApiUrl(API_ENDPOINTS.LOGIN)}`, {
            method: 'POST',
            body: JSON.stringify({ email, password }),
        });
    }

    async register(userData: Partial<User>): Promise<ApiResponseType<User>> {
        return this.request(`${getApiUrl(API_ENDPOINTS.REGISTER)}`, {
            method: 'POST',
            body: JSON.stringify(userData),
        });
    }

    async logout() {
        if (!this.token) return;
        await this.request(getApiUrl(API_ENDPOINTS.LOGOUT), {
            method: 'POST'
        });
        this.clearToken();
    }

    async getMe() {
        return this.request(getApiUrl(API_ENDPOINTS.ME));
    }

    // Products
    async getProducts(): Promise<ApiResponseType<Product[]>> {
        return this.request(getApiUrl(API_ENDPOINTS.PRODUCTS));
    }

    async getProduct(id: number): Promise<ApiResponseType<Product>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_PRODUCT, { id }));
    }

    async createProduct(formData: FormData): Promise<ApiResponseType<Product>> {
        try {
            // Extraer los datos del FormData
            const productData = {
                nombre: formData.get('nombre'),
                descripcion: formData.get('descripcion'),
                precio: formData.get('precio'),
                stock: formData.get('stock'),
                categoria_id: formData.get('categoria_id')
            };

            console.log('Datos del producto a enviar:', productData);

            // Verificar que la categoría esté presente
            if (!productData.categoria_id) {
                return {
                    status: 'error',
                    mensaje: 'La categoría es requerida',
                    data: undefined
                };
            }

            // Primero enviamos los datos básicos del producto
            const jsonResponse = await fetch(getApiUrl(API_ENDPOINTS.PRODUCTS), {
                method: 'POST',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                body: JSON.stringify(productData)
            });

            const jsonData = await jsonResponse.json();
            console.log('Respuesta JSON del servidor:', jsonData);

            // Si hay una imagen y el producto se creó correctamente, subimos la imagen
            const imagen = formData.get('imagen');
            if (jsonData.status === 'success' && jsonData.data && imagen) {
                const productId = jsonData.data.id;
                const imageFormData = new FormData();
                imageFormData.append('imagen', imagen);
                
                // Endpoint para actualizar la imagen
                const imageResponse = await fetch(getApiUrl(API_ENDPOINTS.GET_PRODUCT, { id: productId }), {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'X-Requested-With': 'XMLHttpRequest'
                    },
                    body: imageFormData
                });
                
                const imageData = await imageResponse.json();
                console.log('Respuesta de subida de imagen:', imageData);
            }

            return {
                status: jsonData.status || 'success',
                mensaje: jsonData.mensaje || 'Producto creado exitosamente',
                data: jsonData.data
            };
        } catch (error) {
            console.error('Error al crear producto:', error);
            return {
                status: 'error',
                mensaje: error instanceof Error ? error.message : 'Error desconocido al crear el producto',
                data: undefined
            };
        }
    }

    async updateProduct(id: number, productData: FormData): Promise<ApiResponseType<Product>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_PRODUCT, { id }), {
            method: 'PUT',
            body: productData,
        });
    }

    async deleteProduct(id: number): Promise<ApiResponseType<void>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_PRODUCT, { id }), {
            method: 'DELETE',
        });
    }

    async updateProductStock(id: number, stock: number) {
        return this.request(getApiUrl(API_ENDPOINTS.PRODUCT_STOCK, { id }), {
            method: 'PATCH',
            body: JSON.stringify({ stock })
        });
    }

    async getProductsByCategory(categoryId: number) {
        return this.request(getApiUrl(API_ENDPOINTS.PRODUCTS_BY_CATEGORY, { categoryId }));
    }

    // Categories
    async getCategories(): Promise<ApiResponseType<Category[]>> {
        return this.request(getApiUrl(API_ENDPOINTS.CATEGORIES));
    }

    async getCategory(id: number): Promise<ApiResponseType<Category>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_CATEGORY, { id }));
    }

    async createCategory(categoryData: Partial<Category>): Promise<ApiResponseType<Category>> {
        try {
            const headers = {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-Requested-With': 'XMLHttpRequest'
            };

            console.log('Enviando categoría:', categoryData);
            
            const response = await fetch(getApiUrl(API_ENDPOINTS.CATEGORIES), {
                method: 'POST',
                headers,
                body: JSON.stringify({
                    nombre: categoryData.nombre
                })
            });

            const data = await response.json();
            console.log('Respuesta del servidor:', data);

            if (!response.ok) {
                throw new Error(data.mensaje || `Error del servidor: ${response.status}`);
            }

            return {
                status: data.status || 'success',
                mensaje: data.mensaje || 'Categoría creada exitosamente',
                data: data.data
            };
        } catch (error) {
            console.error('Error al crear categoría:', error);
            return {
                status: 'error',
                mensaje: error instanceof Error ? error.message : 'Error desconocido',
                data: undefined
            };
        }
    }

    async updateCategory(id: number, categoryData: Partial<Category>): Promise<ApiResponseType<Category>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_CATEGORY, { id }), {
            method: 'PUT',
            body: JSON.stringify(categoryData),
        });
    }

    async deleteCategory(id: number): Promise<ApiResponseType<void>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_CATEGORY, { id }), {
            method: 'DELETE',
        });
    }

    async getCategoryProducts(categoryId: number) {
        return this.request(getApiUrl(API_ENDPOINTS.PRODUCTS_BY_CATEGORY, { categoryId }));
    }

    // Sales
    async getSales(): Promise<ApiResponseType<Sale[]>> {
        return this.request(getApiUrl(API_ENDPOINTS.SALES));
    }

    async getSale(id: number): Promise<ApiResponseType<Sale>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_SALE, { id }));
    }

    async createSale(saleData: Partial<Sale>): Promise<ApiResponseType<Sale>> {
        return this.request(getApiUrl(API_ENDPOINTS.SALES), {
            method: 'POST',
            body: JSON.stringify(saleData),
        });
    }

    async updateSale(id: number, saleData: Partial<Sale>): Promise<ApiResponseType<Sale>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_SALE, { id }), {
            method: 'PUT',
            body: JSON.stringify(saleData),
        });
    }

    async deleteSale(id: number): Promise<ApiResponseType<void>> {
        return this.request(getApiUrl(API_ENDPOINTS.GET_SALE, { id }), {
            method: 'DELETE',
        });
    }

    // Users
    async getUsers() {
        return this.request(getApiUrl(API_ENDPOINTS.USERS));
    }

    async getUser(id: number) {
        return this.request(getApiUrl(API_ENDPOINTS.GET_USER, { id }));
    }

    async createUser(userData: any) {
        return this.request(getApiUrl(API_ENDPOINTS.USERS), {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    }

    async updateUser(id: number, userData: any) {
        return this.request(getApiUrl(API_ENDPOINTS.GET_USER, { id }), {
            method: 'PUT',
            body: JSON.stringify(userData)
        });
    }

    async deleteUser(id: number) {
        return this.request(getApiUrl(API_ENDPOINTS.GET_USER, { id }), {
            method: 'DELETE'
        });
    }

    private setToken(token: string) {
        this.token = token;
    }

    private clearToken() {
        this.token = null;
    }
}

export const apiService = new ApiService();
