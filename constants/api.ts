export const API_URL = 'http://punto-de-venta.test';

export const API_BASE_URL = 'http://punto-de-venta.test/api';

export const API_ENDPOINTS = {
    // Auth
    LOGIN: '/login',
    REGISTER: '/register',
    LOGOUT: '/logout',
    ME: '/me',

    // Users
    USERS: '/users',
    GET_USER: '/users/:id',

    // Categories
    CATEGORIES: '/categories',
    GET_CATEGORY: '/categories/:id',
    PRODUCTS_BY_CATEGORY: '/categories/:categoryId/products',
    
    // Products
    PRODUCTS: '/products',
    GET_PRODUCT: '/products/:id',
    PRODUCT_STOCK: '/products/:id/stock',
    
    // Sales
    SALES: '/sales',
    GET_SALE: '/sales/:id',

};

export const API_MESSAGES = {
    ERROR_CONEXION: 'Error de conexión',
    ERROR_SOLICITUD: 'Error en la solicitud',
    ERROR_AUTENTICACION: 'Error de autenticación',
    ERROR_PERMISOS: 'No tiene permisos para realizar esta acción',
    ERROR_NO_ENCONTRADO: 'Recurso no encontrado',
    ERROR_VALIDACION: 'Error de validación',
    EXITO_CREAR: 'Creado exitosamente',
    EXITO_ACTUALIZAR: 'Actualizado exitosamente',
    EXITO_ELIMINAR: 'Eliminado exitosamente',
};

export const getApiUrl = (endpoint: string, params: Record<string, string | number> = {}) => {
    let url = API_BASE_URL + endpoint;
    Object.keys(params).forEach(key => {
        url = url.replace(`:${key}`, params[key].toString());
    });
    return url;
};

export const DEFAULT_HEADERS = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
};

export const getAuthHeader = (token: string) => ({
    ...DEFAULT_HEADERS,
    'Authorization': `Bearer ${token}`
});
