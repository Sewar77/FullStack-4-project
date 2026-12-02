import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});
// for only refresh
const clientApi = axios.create({
    baseURL: "http://localhost:3000/api",
    withCredentials: true,
    headers: {
        "Content-Type": "application/json",
    },
});
export default api;
// api, when i send req, if res = 401 (unautherized).
// when access tokens is invalid
// refresh tokens => 200 done
// !200 => logout
let refreshPromise = null;
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        const status = error.response?.status;
        const url = originalRequest?.url;

        const paths = ["/auth/login", "/auth/register", "/auth/refresh"];
        const isExcluded = paths.some((path) => url.startsWith(path));
        if (
            status !== 401 ||
            !originalRequest ||
            isExcluded ||
            originalRequest._retry // prevent infinte loop
        ) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            if (!refreshPromise) {
                refreshPromise = clientApi
                    .post("/auth/refresh")
                    .finally(() => (refreshPromise = null));
            }
            await refreshPromise; // await all the same req
            return api(originalRequest);
        } catch (error) {
            return Promise.reject(error);
        }
    },
);
