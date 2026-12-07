import { varifyAccessTokens } from "../utils/tokens.Utils.js";

export const protect = (req, res, next) => {
    const accessToken = req.cookies?.accessTokens;

    if (!accessToken) {
        return res.status(401).json({
            message: "Access token is required",
        });
    }

    try {
        const decoded = varifyAccessTokens(accessToken);

        req.user = decoded.user;

        return next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired access token",
        });
    }
};