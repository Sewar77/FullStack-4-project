import { getTraderCategories, getTraderProducts } from "../models/trader.Model.js"

export const getTraderCategoriesController = async (req, res) => {
    try {
        const traderId = req.user.id
        const categories = await getTraderCategories(traderId)
        if (categories.length === 0) {
            return res.status(200).json({ message: "You did not create any categories yet", categories: [] })
        }
        return res.status(200).json({ message: "categories get", categories })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}
export const getTraderProductsController = async (req, res) => {
    try {
        const traderId = req.user.id
        const products = await getTraderProducts(traderId)
        if (products.length === 0) {
            return res.status(200).json({ message: "You did not create any products yet", products: [] })
        }
        return res.status(200).json({ message: "prodsucts get", products })
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }
}