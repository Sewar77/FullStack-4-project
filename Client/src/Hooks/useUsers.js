import { useState } from "react"
import api from "../api"
import toast from "react-hot-toast";
export const useUsers = () => {
    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true);

    const getAllUsers = async () => {
        try {
            const res = await api.get('/users')
            setUsers(res.data.users)
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }
    const deleteUsers = async (id) => {
        try {
            const res = await api.delete(`/user/${id}`)
            await getAllUsers()
            toast.success(res.data.message)
            setLoading(false)
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }
    const editUserRole = async (id, newRole) => {
        try {
            const res = await api.patch(`/user-role/${id}`, newRole)
            setLoading(false)
            toast.success(res.data.message)
        } catch (error) {
            console.log(error);
            setLoading(false);
        }
    }
    return { users, getAllUsers, deleteUsers, editUserRole }
}