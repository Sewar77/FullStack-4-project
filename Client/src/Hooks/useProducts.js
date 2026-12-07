import { useEffect, useState } from "react";
import api from "../api";

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [approvedProducts, setApprovedProducts] = useState([]);
    const [categoriesProducts, setCategoriesProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const getAllApprovedProducts = async () => {
        try {
            const res = await api.get("/approved/products");
            setApprovedProducts(res.data.products);
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };

    const getAllProducts = async () => {
        try {
            const res = await api.get("/products");
            setProducts(res.data.products);
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };
    const getAllProductsByCatName = async (name) => {
        try {
            const res = await api.get(`/category/${name}/products`);
            setCategoriesProducts(res.data.products);
            setLoading(false);
        } catch (error) {
            setLoading(false);
        }
    };
    useEffect(() => {
        getAllApprovedProducts();
    }, []);
    return {
        products,
        loading,
        categoriesProducts,
        getAllProductsByCatName,
        getAllApprovedProducts,
        approvedProducts,
        getAllProducts
    };
};
