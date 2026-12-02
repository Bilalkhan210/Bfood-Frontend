import axios from "axios";

// ==================== ADMIN AXIOS INSTANCE ====================
const adminInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});

// Admin Request Interceptor: Token attach karne ke liye
adminInstance.interceptors.request.use((config) => {
    const adminData = localStorage.getItem('xfoodie-admin');
    
    if (adminData) {
        const { token } = JSON.parse(adminData);
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }
    
    return config;
}, (error) => {
    return Promise.reject(error);
});

// Admin Response Interceptor: Data unwrap karne ke liye
adminInstance.interceptors.response.use(
    (response) => response.data,
    (error) => Promise.reject(error)
);


// ==================== USER AXIOS INSTANCE ====================
const userInstance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});

// User Request Interceptor: User Token attach karne ke liye
userInstance.interceptors.request.use((config) => {
    // Yahan apni user wali localStorage key dein (misal ke tor par 'xfoodie-user' ya 'user')
    const userData = localStorage.getItem('xfoodie-user');
    
    if (userData) {
        // Agar aapka user data direct token hai ya object hai toh uske mutabiq handle karein
        // Agar object hai toh: const { token } = JSON.parse(userData);
        // Agar direct token string hai toh: const token = userData;
        
        try {
            const parsedData = JSON.parse(userData);
            const token = parsedData.token || parsedData;
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        } catch (e) {
            // Agar JSON mein na ho aur direct string ho
            config.headers.Authorization = `Bearer ${userData}`;
        }
    }
    
    return config;
}, (error) => {
    return Promise.reject(error);
});

// User Response Interceptor: Data unwrap karne ke liye
userInstance.interceptors.response.use(
    (response) => response.data,
    (error) => Promise.reject(error)
);

// Exports
export default adminInstance; // Default export mein adminInstance hai (compatibility ke liye)
export { adminInstance as adminAxios, userInstance as userAxios };

export const adminToken = () => {
    return localStorage.getItem('xfoodie-admin') ?
        JSON.parse(localStorage.getItem('xfoodie-admin')).token : null;
};

export const userToken = () => {
  try {
    return localStorage.getItem('xfoodie-admin') || null;
  } catch (e) {
    return null;
  }
};
