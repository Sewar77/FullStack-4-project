import pool from "../config/db.js"

export const createUser = async ({ name, email, hashed_password, role, status }) => {
    const result = await pool.query(`
        insert into users (name, email, hashed_password, role, status) 
        values ($1, $2, $3, $4, $5) returning *
        `, [name, email, hashed_password, role, status])
    return result.rows[0]
}

export const saveRefrshTokens = async (refreshTokens, id) => {
    const result = await pool.query(
        `update users set refresh_rokens=$1 where id=$2 returning *`, [refreshTokens, id]
    )
    return result.rows[0]
}
// مش قانون 
export const rotateRefrehTokens = async (id, oldHasedRefreshTokens, newRefreshTokens) => {
    const result = await pool.query(`
        update users set refresh_rokens=$1 where id=$2
        and refresh_rokens=$3
    `, [newRefreshTokens, id, oldHasedRefreshTokens])

}