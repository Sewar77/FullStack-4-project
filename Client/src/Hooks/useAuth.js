import toast from "react-hot-toast";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const useAuth = () => {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState({})
    const [loading, setLoading] = useState(true)
    const register = async ({ name, email, password, confirmPassword, role }) => {
        try {
            if (!name || !email || !password || !confirmPassword || !role) {
                toast.error("please write down all your information!");
                return;
            }
            if (password !== confirmPassword) {
                toast.error("pasword dont match!");
                return;
            }
            const res = await api.post("/auth/register", {
                name,
                email,
                password,
                confirmPassword,
                role,
            });
            toast.success(res.data.message);
            navigate("/login");
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data.message)
        }
    };
    const login = async ({ email, password }) => {
        try {
            if (!email || !password) {
                toast.error("please write down all your information!");
                return;
            }
            const res = await api.post("/auth/login", { email, password });

            console.log(res);

            const role = res.data.user.role;
            if (role === "admin") {
                navigate("/admin");
            } else if (role === "trader") {
                if (res.data.user.status === "approved") {
                    navigate("/trader/dashboard");
                }
                else {
                    toast("please wait until admin approve your account")
                    return
                }
            } else {
                navigate("/");
            }
            toast.success(res.data.message);
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data.message)
        }
    };

    const authMe = async () => {
        try {
            const res = await api.get('/auth/me')
            setCurrentUser(res.data.currentUser)
            setLoading(false)
        } catch (error) {
            console.error(error);
            setLoading(false)
        }
    }
    const logout = async () => {
        try {
            const res = await api.post('/auth/logout')
            setCurrentUser({})
            navigate('/')
            setLoading(false)
        } catch (error) {
            console.error(error);
            setLoading(false)
        }
    }

    return { register, login, authMe, currentUser, loading, logout };
};
