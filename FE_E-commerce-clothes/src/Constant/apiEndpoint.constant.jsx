// const BASE_URL = import.meta.env.BASE_URL || 'http://localhost:8080/api';

const API_ENDPOINT = {
    BASE_URL: import.meta.env.VITE_BASE_URL,
    AUTH: {
        LOGIN: '/auth/login',
        LOGOUT: '/auth/logout',
        REGISTER: '/auth/register',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
    },
    USER: {
        GET_ALL: '/user',
        GET_BY_EMAIL: (email) => `/user/email/${email}`,
        DELETE: (id) => `/user/${id}`, 
        CREATE: '/user',
        UPDATE: (id) => `/user/${id}`,
        MY_PROFILE: '/user/profile',   
    },
    PRODUCT: {
        GET_ALL: '/product',
        GET_BY_ID: (id) => `/product/${id}`,
        DELETE: (id) => `/product/${id}`,
        CREATE: '/product',
        UPDATE: (id) => `/product/${id}`,
    },
    CATEGORY:{
        GET_ALL: '/categories',
        GET_BY_ID: (id) => `/categories/${id}`,
        DELETE: (id) => `/categories/${id}`,
        CREATE: '/categories',
        UPDATE: (id) => `/categories/${id}`,
    },
    CART:{
        GET_BY_USER_ID: (userId) => `/cart/${userId}`,
        ADD_ITEM: '/cart/add',
        UPDATE_ITEM_QUANTITY: '/cart/update',
        REMOVE_ITEM: (id) => `/cart/remove/${id}`,
        GET_ITEMS: (cartId) => `/cart/items/${cartId}`,
        CLEAR: (cartId) => `/cart/clear/${cartId}`,
    },
    FILE: {
        GET_IMAGE: (filename) => `/files/${filename}`
    },

}
export default API_ENDPOINT;