//crud operation products
import pool from "../config/db.js";
export const createProduct = async ({
    name,
    description,
    price,
    stock,
    image_url,
    category_id,
    created_by,
    status,
}) => {
    const result = await pool.query(
        `
    insert into products (name, description, price, stock, image_url, category_id, created_by, status)
         values ($1, $2, $3, $4, $5, $6, $7, $8) returning *
        `,
        [
            name,
            description,
            price,
            stock,
            image_url,
            category_id,
            created_by,
            status,
        ],
    );
    return result.rows[0]; // the last row
};
export const getAllProducts = async () => {
    const result = await pool.query(`
        select p.*, c.name as category_name, u.name as created_by_user
        from products p
        left join categories c
        on c.id = p.category_id
        left join users u
        on u.id = p.created_by 
        `);
    return result.rows; //all rows
};
// join
export const getProductById = async (id) => {
    const result = await pool.query(
        `select p.*, c.name as category_name, u.name as created_by_user
        from products p 
        left join categories c
        on c.id = p.category_id 
        left join users u
        on u.id = p.created_by       
        where p.id=$1`,
        [id],
    );
    return result.rows[0]; // only one row
};
export const getAllApprovedProducts = async () => {
    const result = await pool.query(
        `select p.*, c.name as category_name
        from products p 
        left join categories c
        on c.id = p.category_id    
        where p.status='approved'`,
    );
    return result.rows;
};
export const deleteProduct = async (id) => {
    const result = await pool.query(
        `delete from products where id=$1 returning *`,
        [id],
    );
    return result.rows[0];
};
export const getProductByCategoryName = async (name) => {
    const result = await pool.query(
        `
        select p.*, c.name as category_name
        from products p
        left join categories c
        on c.id = p.category_id
        where c.name = $1
        `, [name]
    )
    return result.rows
}
//update 

export const getPendingProducts = async () => {
    const result = await pool.query(`
    select p.*, c.name as category_name, u.name as created_by_user
        from products p 
        left join categories c
        on c.id = p.category_id 
        left join users u
        on u.id = p.created_by       
        where p.status='pending'
    `)
    return result.rows
}