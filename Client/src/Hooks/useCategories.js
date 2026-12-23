import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
export const useCategories = () => {
    const [categories, setCategories] = useState([]);
    const [approvedCategories, setApprovedCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const getAllCategories = async () => {
        try {
            const res = await api.get("/categories");
            setCategories(res.data.categories);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };
    const getAllApprovedCategories = async () => {
        try {
            const res = await api.get("/approved/categories");
            setApprovedCategories(res.data.categories);
            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };
    const addCategory = async (data) => {
        try {
            const res = await api.post("/category", data);
            toast.success(res.data.message);
            await getAllCategories();
        } catch (error) {
            console.log(error.response.data.data);
            toast.error(error.response.data.data || error.response.data.message);
        }
    };
    const deleteCategory = async (id) => {
        try {
            const res = await api.delete(`/category/${id}`);
            toast.success(res.data.message);
            await getAllCategories();
        } catch (error) {
            console.log(error.response.data.data);
            toast.error(error.response.data.data || error.response.data.message);
        }
    };
    const updateCategory = async (id, newData) => {
        try {
            const res = await api.put(`/category/${id}`, newData);
            toast.success(res.data.message);
            await getAllCategories();
        } catch (error) {
            console.log(error.response.data.data);
            toast.error(error.response.data.data || error.response.data.message);
        }
    };
    const updateCategoryStatus = async (id, newStatus) => {
        try {
            console.log(id, newStatus);

            const res = await api.put(`/category-status/${id}`, { newStatus });
            toast.success(res.data.message);
            await getAllCategories();
        } catch (error) {
            console.log(error.response.data.data);
            toast.error(error.response.data.data || error.response.data.message);
        }
    };
    useEffect(() => {
        getAllApprovedCategories();
        // run for the code
    }, []);

    return {
        categories,
        loading,
        getAllCategories,
        approvedCategories,
        updateCategoryStatus,
        updateCategory,
        addCategory,
        deleteCategory,
    };
};
