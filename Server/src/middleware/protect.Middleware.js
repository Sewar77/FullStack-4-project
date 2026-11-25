import { varifyAccessTokens } from "../utils/tokens.Utils.js";

export const protect = (req, res, next) => {
    try {
        const accessTokens = res.cookies?.accessTokens;
        if (!accessTokens) {
            return res.status(401).josn({ message: "Access deniend!" })
        }

        let decoded = varifyAccessTokens(accessTokens)
        if (decoded.type !== "access") {
            return res.status(403).josn({ message: "invalid token type" })
        }
        req.user = decoded.user
        next()
    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "internal server error" })
    }

}