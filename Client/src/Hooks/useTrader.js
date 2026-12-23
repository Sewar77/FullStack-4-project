import { useEffect, useState } from "react";
import api from "../api";
import toast from "react-hot-toast";
export const useTrader = () => {
    const [traderCategories, setTraderCategories] = useState([]);
    const [traderProducts, setTraderProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const getAllTraderCategories = async () => {
        try {
            const res = await api.get("/trader/categories");
            setTraderCategories(res.data.categories);
            setLoading(false);
            console.log(res.data);

        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };
    const getAllTraderProducts = async () => {
        try {
            const res = await api.get("/trader/products");
            setTraderProducts(res.data.products);

            setLoading(false);
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    };
    return {
        loading,
        getAllTraderCategories,
        getAllTraderProducts,
        traderCategories,
        traderProducts,
    };
};
