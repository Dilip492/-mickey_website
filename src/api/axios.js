
import axios from "axios";

const API_URL = "https://mickey.dawebsolutions.com";

const api = axios.create({
    baseURL: API_URL,
    timeout: 10000,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
    },
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {

        // Get token from localStorage
        const token = localStorage.getItem("token");

        // Attach Bearer Token
        if (token) {
            config.headers.set(
                "Authorization",
                `Bearer ${token}`
            );
        }

        console.log(
            "➡️",
            config.method?.toUpperCase(),
            config.url
        );

        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
    (response) => response,

    (error) => {
        if (error.response?.status === 401) {
            console.log("Session expired");
        }

        return Promise.reject(error);
    }
);

export default api;
