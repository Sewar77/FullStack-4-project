import { useEffect, useState } from "react"
import api from "../api"

export const useCategories = () => {
    const [categories, setCategories] = useState([])
    const [approvedCategories, setApprovedCategories] = useState([])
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
    const getAllApprovedCategories = async () => {
        try {
            const res = await api.get("/approved/categories")
            setApprovedCategories(res.data.categories)
            setLoading(false)
        } catch (error) {
            console.log(error)
            setLoading(loading)
        }
    }
    useEffect(() => {
        getAllApprovedCategories()
        // run for the code
    }, [])

    return { categories, loading, getAllCategories, approvedCategories }
}