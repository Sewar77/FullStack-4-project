// generate
import jwt from "jsonwebtoken"
export const generateAccessTokens = (user) => {
    return jwt.sign(
        { user, type: "access" }, // payload 
        process.env.ACCESS_SECRET_KEY,
        { expiresIn: "15m" }
    )
}
export const generateRefreshTokens = (user) => {
    return jwt.sign(
        { user, type: "refresh" },
        process.env.REFRESH_SECRET_KEY,
        { expiresIn: "7d" }
    )
}
// varify
export const varifyAccessTokens = (token) => {
    const payload = jwt.verify(
        token,
        process.env.ACCESS_SECRET_KEY,
    )
    if (payload.type !== 'access') {
        throw new Error("invalid access tokens")
    }
    // payload = {
    // user:{}, type:""
    //}
    return payload
}
export const varifyRefreshTokens = (token) => {
    const payload = jwt.verify(
        token,
        process.env.REFRESH_SECRET_KEY,
    )
    if (payload.type !== 'refresh') {
        throw new Error("invalid refresh tokens")
    }
    return payload
}

// hash the refesh token
export const hashRefreshTokens = (token) => {
    return crypto.createHash("sha256").update(token).digest("hex")
}








