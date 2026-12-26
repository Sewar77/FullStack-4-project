import {
    createUser,
    rotateRefrehTokens,
    saveRefrshTokens,
} from "../models/auth.Model.js";
import {
    generateAccessTokens,
    generateRefreshTokens,
    hashRefreshTokens,
    varifyRefreshTokens,
} from "../utils/tokens.Utils.js";
import { getUserByEmail, getUserById } from "../models/user.Model.js";
import cookie from "cookie-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const createUserController = async (req, res) => {
    try {
        // read data
        const { name, email, password, confirmPassword, role } = req.body;
        // validation => done!
        //if the email is already exist
        const isExist = await getUserByEmail(email);
        // null(false - email not existed ) or obj(true - email existed)
        if (isExist) {
            //conflict
            return res.status(409).json({ message: "This email is in used!" });
        }
        let status = role === "user" ? "approved" : "pending"; //id role=user => statts:approved
        // if role=trader => status:pending
        const salt = await bcrypt.genSalt(10);
        const hashed_password = await bcrypt.hash(password, salt);
        const newUser = await createUser({
            name,
            email,
            hashed_password,
            role,
            status,
        });
        if (!newUser) {
            return res.status(500).json({
                message: "your account has not been created, try again later",
            });
        }
        let message = role === "user" ? "accout created successfully" : "Please wait admin to approve your account"
        return res
            .status(201)
            .json({ message: message, user: newUser });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const login = async (req, res) => {
    try {
        // read data
        const { email, password } = req.body;
        // validation
        //done
        // email, password,
        const isExist = await getUserByEmail(email);
        if (!isExist) {
            return res.status(400).json({ message: "You dont have account" });
        }
        const isMtach = await bcrypt.compare(password, isExist.hashed_password);
        if (!isMtach) {
            return res
                .status(400)
                .json({ message: "password or email are not correct!" });
        }
        // tokens =>
        // access token => 15m
        // refresh tokens => 7days
        const user = {
            id: isExist.id,
            name: isExist.name,
            role: isExist.role,
            email: isExist.email,
            status: isExist.status
        };
        const accessTokens = generateAccessTokens(user);
        const refreshTokens = generateRefreshTokens(user);

        const hashes_Refresh = hashRefreshTokens(refreshTokens);
        // hashes_Refresh save in database
        const save = await saveRefrshTokens(hashes_Refresh, isExist.id);
        if (!save) {
            return res.status(403).json({ message: "you account not active" });
        }
        const isProduction = process.env.NODE_ENV === "production";
        // save access, refresh tokens in cookie
        res.cookie("refreshTokens", refreshTokens, {
            httpOnly: true,
            secure: isProduction, // Fixed typo
            sameSite: "strict", // Fixed camelCase & changed "static" to "strict"
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        res.cookie("accessTokens", accessTokens, {
            httpOnly: true,
            secure: isProduction, // Fixed typo
            sameSite: "strict", // Fixed camelCase & changed "static" to "strict"
            maxAge: 15 * 60 * 1000, // 15 minutes
        });

        return res.status(200).json({ message: "login successfuylly", user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const refreshTokensController = async (req, res) => {
    try {
        // 1. Read refresh token
        const oldRefreshTokens = req.cookies?.refreshTokens;

        if (!oldRefreshTokens) {
            return res.status(401).json({
                message: "Refresh token is required",
            });
        }

        // 2. Verify refresh token
        let decoded;

        try {
            decoded = varifyRefreshTokens(oldRefreshTokens);
        } catch (error) {
            return res.status(401).json({
                message: "Invalid or expired refresh token",
            });
        }

        // 3. Read user ID
        const userId = decoded.user.id;

        // 4. Get updated user data
        const currentUser = await getUserById(userId);

        if (!currentUser) {
            return res.status(401).json({
                message: "User not found",
            });
        }

        // 5. Check account status
        if (currentUser.status !== "approved") {
            return res.status(403).json({
                message: "Your account is not active",
            });
        }

        // 6. Prepare safe payload
        const user = {
            id: currentUser.id,
            name: currentUser.name,
            email: currentUser.email,
            role: currentUser.role,
        };

        // 7. Generate new tokens
        const newAccessTokens = generateAccessTokens(user);
        const newRefreshTokens = generateRefreshTokens(user);

        // 8. Hash refresh tokens
        const hashedOldRefreshTokens = hashRefreshTokens(oldRefreshTokens);

        const hashedNewRefreshTokens = hashRefreshTokens(newRefreshTokens);

        // 9. Rotate refresh token
        const rotated = await rotateRefrehTokens(
            userId,
            hashedOldRefreshTokens,
            hashedNewRefreshTokens,
        );

        if (!rotated) {
            return res.status(401).json({
                message: "Refresh token is invalid or revoked",
            });
        }

        // 10. Cookie configuration
        const isProduction = process.env.NODE_ENV === "production";

        const cookieOptions = {
            httpOnly: true,
            secure: isProduction,
            sameSite: "strict",
            path: "/",
        };

        // 11. Set new cookies
        res.cookie("refreshTokens", newRefreshTokens, {
            ...cookieOptions,
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.cookie("accessTokens", newAccessTokens, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000,
        });

        // 12. Send response
        return res.status(200).json({
            message: "Tokens refreshed successfully",
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const authMe = async (req, res) => {
    try {

        const currentUser = await getUserById(req.user?.id);

        if (!currentUser) {
            return res.status(404).json({
                message: "User not found",
            });
        }

        return res.status(200).json({
            currentUser: {
                id: currentUser.id,
                name: currentUser.name,
                email: currentUser.email,
                role: currentUser.role,
                status: currentUser.status,
            },
        });
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};

export const logout = async (req, res) => {
    try {
        const deleteTokens = await saveRefrshTokens("", req.user.id);
        // Logout example matching your cookie setup
        res.clearCookie("accessTokens", {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",

        });
        res.clearCookie("refreshTokens", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production", // Fixed typo
            sameSite: "strict", // Fixed camelCase & changed "static" to "strict"
        });
        return res.status(200).json({ message: "logout successfully" })
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
}
