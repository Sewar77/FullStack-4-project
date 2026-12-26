import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";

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
            console.log(res.data.products);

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
    const addProduct = async ({
        name,
        description,
        price,
        stock,
        image_url,
        category_id,
    }) => {
        try {
            const res = await api.post("/product", {
                name,
                description,
                price,
                stock,
                image_url,
                category_id,
            });
            console.log(res);

            setLoading(false);
            toast.success(res.data.message)
            await getAllProducts();
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };
    const deleteProduct = async (id) => {
        try {
            console.log(id);
            const res = await api.delete(`/product/${id}`)
            await getAllProducts()
            toast.success(res.data.message)
            setLoading(false)
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }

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
        getAllProducts,
        addProduct, deleteProduct
    };
};
