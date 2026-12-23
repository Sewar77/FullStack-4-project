import pool from "../config/db.js";
export const createCategory = async ({
    name,
    description,
    status = "approved",
    created_by
}) => {
    const result = await pool.query(
        `
        insert into categories (name,status, description, created_by)
         values ($1, $2, $3, $4) returning *
        `,
        [name, status, description, created_by],
    );
    return result.rows[0]; // return only one row (the last), the row that has been inserted!
};
export const getAllCategories = async () => {
    const result = await pool.query(`
         select c.*, u.name as created_by, u.role as user_role
        from categories c
        left join users u
        on u.id = c.created_by 
       
        `);
    return result.rows; // all the sxisted rows!
};
export const getAllApprovedCategories = async () => {
    const result = await pool.query(`
        select * from categories where status='approved'
        `);
    return result.rows; // all the sxisted rows!
};
export const getCategoryById = async (id) => {
    const result = await pool.query(
        `
        select * from categories where id=$1 
        `,
        [id],
    );
    // sql injection
    return result.rows[0]; // return only one! = {}
};
export const getCategoryByName = async (name) => {
    const result = await pool.query(
        `
        select * from categories where name=$1 
        `,
        [name],
    );
    return result.rows[0];
};

export const deleteCategory = async (id) => {
    const result = await pool.query(
        `
        delete from categories where id=$1 returning *
        `,
        [id],
    );
    return result.rows[0];
};

export const updateCategory = async ({ id, name, description, status, updated_at }) => {
    const result = await pool.query(
        `
        update categories set name=$1, description=$2, status=$3, updated_at=$4 where id=$5 returning *
        `,
        [name, description, status, updated_at, id],
    );
    return result.rows[0];
};

export const updateCategoryStatus = async ({ id, newStatus, updated_at }) => {
    console.log({ id, newStatus, updated_at });

    const result = await pool.query(
        `
        update categories set status=$1, updated_at=$2 where id=$3 returning *
        `,
        [newStatus, updated_at, id],
    );
    return result.rows[0];
};
export const getPendingCategories = async () => {
    const result = await pool.query(`
    select * from categories
where status='pending'
    `)
    return result.rows
}
// model where only db runs,
// no logic, no validation, no everyhitng!
// talk to db and get result!
