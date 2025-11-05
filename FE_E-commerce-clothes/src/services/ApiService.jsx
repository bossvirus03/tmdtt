import axios from "axios";
import { getToken } from "./localStorageService";
import API_ENDPOINT from "../Constant/apiEndpoint.constant.jsx";
import { removeToken } from "./localStorageService";

// =============================
// REVIEW DUMMY DATA (Demo only)
// =============================
export const reviews = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations."
  },
  {
    name: "John D.",
    rating: 4,
    text: "Great quality, will definitely buy more."
  },
  {
    name: "Emily R.",
    rating: 5,
    text: "Absolutely love my new dress! It fits perfectly and the fabric is so soft. Highly recommend!"
  },
  {
    name: "Michael B.",
    rating: 4,
    text: "The jacket I purchased is stylish and comfortable, though I wish it was available in more colors."
  },
  {
    name: "Anna K.",
    rating: 5,
    text: "The best shopping experience! The clothes are even better in person. I'm in love with everything I bought!"
  },
  {
    name: "David L.",
    rating: 3,
    text: "The product was good, but the delivery took longer than expected."
  },
  {
    name: "Jessica P.",
    rating: 5,
    text: "I am so impressed with the quality of the gym wear I ordered. Perfect for workouts and so stylish!"
  },
  {
    name: "Chris T.",
    rating: 4,
    text: "The quality is great, but I had to return a size that didn't fit. Customer service was very helpful though!"
  }
];

// =============================
// PRODUCT (MockAPI demo)
// =============================
export const onGetProductSellList = async () => {
  const response = await axios.get("https://676d89e6df5d7dac1cc86fde.mockapi.io/product/sell");  
  return response.data;
}

export const onGetProductDetail = async ({id}) => {
  const response = await axios.get(`https://676d89e6df5d7dac1cc86fde.mockapi.io/product/sell/${id}`);
  return response.data;
}



// =============================
// AXIOS INSTANCE & INTERCEPTORS
// =============================
const apiClient = axios.create({
  baseURL: API_ENDPOINT.BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});



// Add token to request headers
apiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);



// Handle 401 Unauthorized
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeToken();
      // NOTE: Không thể dùng useNavigate ở đây (ngoài React context)
      // Nên chỉ removeToken, việc redirect nên xử lý ở component khi gặp lỗi 401
    }
    return Promise.reject(error);
  }
);





// =============================
// AUTH APIs
// =============================
export const login = (email, password) => {
  return apiClient.post(API_ENDPOINT.AUTH.LOGIN, { email, password });
};

export const logout = () => {
  return apiClient.post(API_ENDPOINT.AUTH.LOGOUT);
};

export const register = (userData) => {
  return apiClient.post(API_ENDPOINT.AUTH.REGISTER, userData);
};

export const forgotPassword = (email) => {
  return apiClient.post(API_ENDPOINT.AUTH.FORGOT_PASSWORD, { email });
};

export const resetPassword = (token, newPassword) => {
  return apiClient.post(API_ENDPOINT.AUTH.RESET_PASSWORD, { token, newPassword });
};




// =============================
// USER APIs
// =============================
export const getAllUsers = () => {
  return apiClient.get(API_ENDPOINT.USER.GET_ALL);
};

export const createUser = (userData) => {
  return apiClient.post(API_ENDPOINT.USER.CREATE, userData);
};

export const updateUser = (id, userData) => {
  return apiClient.put(API_ENDPOINT.USER.UPDATE(id), userData);
};

export const deleteUser = (id) => {
  return apiClient.delete(API_ENDPOINT.USER.DELETE(id));
};

export const myProfile = () => {
  return apiClient.get(API_ENDPOINT.USER.MY_PROFILE);
}




// =============================
// PRODUCT APIs
// =============================
export const getAllProducts = () => {
  return apiClient.get(API_ENDPOINT.PRODUCT.GET_ALL);
};

export const deleteProduct = (id) => {
  return apiClient.delete(API_ENDPOINT.PRODUCT.DELETE(id));
};

export const getProductById = (id) => {
  return apiClient.get(API_ENDPOINT.PRODUCT.GET_BY_ID(id));
};

export const createProduct = (productData) => {
  return apiClient.post(API_ENDPOINT.PRODUCT.CREATE, productData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const updateProduct = (id, productData) => {
  return apiClient.put(API_ENDPOINT.PRODUCT.UPDATE(id), productData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};


// =============================
// CATEGORY APIs
// =============================
export const getAllCategories = () => {
  return apiClient.get(API_ENDPOINT.CATEGORY.GET_ALL);
};

export const getCategoryById = (id) => {
  return apiClient.get(API_ENDPOINT.CATEGORY.GET_BY_ID(id));
};

export const createCategory = (categoryData) => {
  return apiClient.post(API_ENDPOINT.CATEGORY.CREATE, categoryData);
}

export const updateCategory = (id, categoryData) => {
  return apiClient.put(API_ENDPOINT.CATEGORY.UPDATE(id), categoryData);
};

export const deleteCategory = (id) => {
  return apiClient.delete(API_ENDPOINT.CATEGORY.DELETE(id));
};



// =============================
// CART APIs
// =============================
export const getCartByUserId = (userId) => {
  return apiClient.get(API_ENDPOINT.CART.GET_BY_USER_ID(userId));
};

export const addCartItem = (cartItemData) => {
  return apiClient.post(API_ENDPOINT.CART.ADD_ITEM, cartItemData,{
  headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const updateCartItemQuantity = (cartItemData) => {
  return apiClient.put(API_ENDPOINT.CART.UPDATE_ITEM_QUANTITY, cartItemData);
};

export const removeCartItem = (cartItemId) => {
  return apiClient.delete(API_ENDPOINT.CART.REMOVE_ITEM(cartItemId));
};

export const getCartItems = (cartId) => {
  return apiClient.get(API_ENDPOINT.CART.GET_ITEMS(cartId));
};

export const clearCart = (cartId) => {
  return apiClient.delete(API_ENDPOINT.CART.CLEAR(cartId));
}

// =============================
// FILE APIs
// =============================
export const getFileImageUrl = (filename) => {
  return `${API_ENDPOINT.BASE_URL}${API_ENDPOINT.FILE.GET_IMAGE(filename)}`;
};