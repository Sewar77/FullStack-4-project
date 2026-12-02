import toast from "react-hot-toast";
import api from "../api";
import { useNavigate } from "react-router-dom";

export const useAuth = () => {
    const navigate = useNavigate();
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
        }
    };
    const login = async ({ email, password }) => {
        try {
            if (!email || !password) {
                toast.error("please write down all your information!");
                return;
            }
            const res = await api.post("/auth/login", { email, password });
            toast.success(res.data.message);
            console.log(res);

            const role = res.data.user.role;
            if (role === "admin") {
                navigate("/admin/dashboard");
            } else if (role === "trader") {
                navigate("/trader/dashboard");
            } else {
                navigate("/");
            }
        } catch (error) {
            console.error(error);
        }
    };

    return { register, login };
};
