import axios from "axios";

const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

// Separate instance to avoid infinite interceptor loops
const refreshApi = axios.create({
    baseURL: BASE_URL,
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});

let refreshPromise = null;

const EXCLUDED_PATHS = ["/auth/login", "/auth/register", "/auth/refresh", "/auth/logout"];

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        const status = error.response?.status;
        const url = originalRequest?.url || "";

        const isExcluded = EXCLUDED_PATHS.some((path) => url.includes(path));

        if (
            status !== 401 ||
            !originalRequest ||
            isExcluded ||
            originalRequest._retry
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            if (!refreshPromise) {
                refreshPromise = refreshApi.post("/auth/refresh").finally(() => {
                    refreshPromise = null;
                });
            }

            await refreshPromise;

            // Retry the original failed request
            return api(originalRequest);
        } catch (refreshError) {
            // Handle logout here when refresh fails (e.g., refresh token expired)
            // window.location.href = '/login';
            return Promise.reject(refreshError);
        }
    },
);

export default api;
