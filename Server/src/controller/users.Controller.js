import { deleteUser, getAllUsers, getPendingUsers, getUserByEmail, getUserById, updateUserRole, updateUserStatus } from "../models/user.Model.js"
export const getAllUsersController = async (req, res) => {
    try {
        const users = await getAllUsers()
        if (users.length === 0) {
            return res.status(200).json({ message: "No users yet!", users: [] })
        }
        return res.status(200).json({ message: "users gets", users })
    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
}
export const getUserByIdController = async (req, res) => {
    try {
        const { id } = req.params //from api params
        if (!id) {
            return res.status(400).json({ message: "no id provieded" })
        }
        const user = await getUserById(id)
        if (!user) {
            return res.status(404).json({ message: "user not found!" })
        }
        return res.status(200).json({ message: "user found by id", user })
    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
}
export const getUserByEmailController = async (req, res) => {
    try {
        const { email } = req.body //from api body
        const user = await getUserByEmail(email)
        if (!user) {
            return res.status(404).json({ message: "user not found!" })
        }
        return res.status(200).json({ message: "user found by email", user })
    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
}
export const deleteUserController = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await deleteUser(id)
        if (!user) {
            return res.status(500).json({ message: "somethinng went wrong, user could not be deleted!" })
        }
        return res.status(200).json({ message: "user deleted" }) //on delete no data in res
    } catch (error) {
        return res.status(500).json({ message: "internal server error" })
    }
}
export const updateUserStatusController = async (req, res) => {
    try {
        const { id } = req.params;
        const { newStatus } = req.body
        console.log(req.body);

        // validation 
        // debug 
        const user = await updateUserStatus(id, newStatus)
        if (!user) {
            return res.status(500).json({ message: "somethinng went wrong, user could not be updated!" })
        }
        return res.status(200).json({ message: "user staus updated", user })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}
export const updateUserRoleController = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.body);

        const { newRole } = req.body

        // validation 
        // debug 
        const user = await updateUserRole(id, newRole)
        if (!user) {
            return res.status(500).json({ message: "somethinng went wrong, user could not be updated!" })
        }
        return res.status(200).json({ message: "user role updated", user })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}
export const getPendingUsersController = async (req, res) => {
    try {
        const users = await getPendingUsers()
        if (users.length === 0) {
            return res.status(200).json({ message: "no pending users", users: [] })
        }
        return res.status(200).json({ message: "there are", users })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}