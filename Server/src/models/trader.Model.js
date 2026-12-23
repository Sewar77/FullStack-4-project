import pool from "../config/db.js";

export const getTraderProducts = async (traderId) => {
    const result = await pool.query(`
        select p.*, c.name as category_name, u.name as created_by_user
        from products p
        left join categories c
        on c.id = p.category_id
        left join users u
        on u.id = p.created_by 
        where u.id=$1
        `, [traderId])
    return result.rows
}

export const getTraderCategories = async (traderId) => {
    const result = await pool.query(`
        select c.*, u.name as created_by
        from categories c
        left join users u
        on u.id = c.created_by 
        where created_by=$1
        `, [traderId])
    return result.rows
}