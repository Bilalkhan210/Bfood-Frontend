import axios from "axios";

const instance = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    }
});

// Request Interceptor: Token attach karne ke liye
instance.interceptors.request.use((config) => {
    // Yahan setItem ki jagah getItem hona chahiye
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

// Response Interceptor: Data unwrap karne ke liye
instance.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default instance;