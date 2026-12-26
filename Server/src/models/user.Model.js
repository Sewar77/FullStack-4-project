//crud 
// create=> auth
import pool from "../config/db.js"
// read
export const getAllUsers = async () => {
  const result = await pool.query(`
    select id, name, email, role, status, created_at, updated_at
      from users
        `)  // sernsitive data stay in database
  // return result.rows[0] // get one
  return result.rows // get all 
}
export const getUserById = async (id) => {
  const result = await pool.query(`
      select id, name, email, role, status, created_at, updated_at
      from users where id=$1`, [id]) // sql injection 
  return result.rows[0] // correct
}
export const getUserByEmail = async (email) => {
  const result = await pool.query(`
      select * from users where email=$1`, [email]) // sql injection 
  // return result.rows
  return result.rows[0] // correct
}
export const deleteUser = async (id) => {
  const result = await pool.query(` delete from users where id=$1 returning *`, [id])
  return result.rows[0];
}
export const updateUserStatus = async (id, newStatus) => { // for admin
  const result = await pool.query(`update users set status=$1 where id=$2 returning *`, [newStatus, id])
  return result.rows[0] // undefined
}
export const updateUserRole = async (id, newRole) => { // for admin
  const result = await pool.query(`update users set role=$1 where id=$2 returning *`, [newRole, id])
  return result.rows[0] // undefined
}
export const getPendingUsers = async () => {
  const result = await pool.query(`
    select id, name, email, role, status, created_at, updated_at from users
where status='pending'

    `)
  return result.rows
}