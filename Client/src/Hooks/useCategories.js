import { useEffect, useState } from "react"
import api from "../api"

export const useCategories = () => {
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const getAllCategories = async () => {
        try {
            const res = await api.get("/categories")
            setCategories(res.data.categories)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(loading)
        }
    }
    useEffect(() => {
        getAllCategories()
        // run for the code
    }, [])

    return { categories, loading }
}