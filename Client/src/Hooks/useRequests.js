import { useState, useCallback } from "react";
import api from "../api";
import toast from "react-hot-toast";

export const useRequests = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getRequests = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // Run all three requests at the same time
            const [catRes, usersRes, productsRes] = await Promise.all([
                api.get("/categories/pending"),
                api.get("/users/pending"),
                api.get("/products/pending"),
            ]);
            // Extract .data (assuming Axios) and tag each item by type if needed
            const combined = [
                ...(catRes.data?.categories || []).map((item) => ({ ...item, requestType: "categories" })),
                ...(usersRes.data?.users || []).map((item) => ({ ...item, requestType: "users" })),
                ...(productsRes.data?.products || []).map((item) => ({ ...item, requestType: "products" })),
            ];
            setRequests(combined);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to fetch pending requests");
            console.error("Error fetching requests:", err);
        } finally {
            setLoading(false);
        }
    }, []);

    const editUserStatus = async (id, newStatus) => {
        try {
            const res = await api.patch(`/user/${id}`, { newStatus })
            setLoading(false)
            toast.success(res.data.message)
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }
    return { requests, loading, error, getRequests, editUserStatus };
};
