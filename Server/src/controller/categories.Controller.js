import { createCategory, deleteCategory, getAllApprovedCategories, getAllCategories, getCategoryByName, getPendingCategories, updateCategory, updateCategoryStatus } from "../models/categories.Model.js"

export const createCategoryController = async (req, res) => {
    try {
        const { name, description } = req.body // validate already 
        console.log(req.body);

        const isExist = await getCategoryByName(name)
        if (isExist) {
            return res.status(409).json({ message: "category name already exist!" })
            //conflict
        }
        let status = "pending"
        const role = req.user.role
        if (role === "admin") {
            status = "approved";
        }
        const created_by = req.user.id
        const newCategory = await createCategory({ name, description, status, created_by })
        if (!newCategory) { //!{} , [].length
            return res.status(400).json({ message: "something went wrong in adding new category, please try again later" })
        }
        return res.status(201).json({ message: "category added successfully", category: newCategory })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

export const getAllCategoriesController = async (req, res) => {
    try {
        const categories = await getAllCategories()
        if (categories.length === 0) {
            return res.status(200).json({ message: "no categories yet", categories: [] })
        }
        return res.status(200).json({ message: "categories get", categories })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

export const getAllApprovedCategoriesController = async (req, res) => {
    try {
        const categories = await getAllApprovedCategories()
        if (categories.length === 0) {
            return res.status(200).json({ message: "no categories yet", categories: [] })
        }
        return res.status(200).json({ message: "categories get", categories })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}
export const deleteCategoryController = async (req, res) => {
    try {
        const { id } = req.params
        const category = await deleteCategory(id)
        if (!category) {
            return res.status(404).json({ message: "category could not fe found to delete" })
        }
        return res.status(200).json({ message: "category deleted successfully" })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}

export const updateCategoryController = async (req, res) => {
    try {
        const { id } = req.params
        const { name, description, status } = req.body
        console.log(req.body)
        if (name) {
            const existingCategory = await getCategoryByName(name);
            if (existingCategory && String(existingCategory.id) !== String(id)) {
                return res.status(409).json({
                    message: "Please choose another name because it already exists!"
                });
            }
        }
        const updated_at = new Date()
        const category = await updateCategory({ id, name, description, status, updated_at })
        if (!category) {
            return res.status(404).json({ message: "category could not fe found to update" })
        }
        return res.status(200).json({ message: "category updated successfully", category })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}
export const getPendingCategoriesController = async (req, res) => {
    try {
        const categories = await getPendingCategories()
        if (categories.length === 0) {
            return res.status(200).json({ message: "no pending categories", categories: [] })
        }
        return res.status(200).json({ message: "there are", categories })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}
export const updateCategoriesStatusController = async (req, res) => {
    try {
        const { id } = req.params;
        const { newStatus } = req.body
        // validation 
        // debug 
        const updated_at = new Date()
        const user = await updateCategoryStatus({ id, newStatus, updated_at })
        if (!user) {
            return res.status(500).json({ message: "somethinng went wrong, user could not be updated!" })
        }
        return res.status(200).json({ message: "user staus updated", user })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}