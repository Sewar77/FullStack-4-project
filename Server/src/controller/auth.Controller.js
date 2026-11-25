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
        return res
            .status(201)
            .json({ message: "accout created successfully", user: newUser });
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
        };
        const accessTokens = generateAccessTokens(user);
        const refreshTokens = generateRefreshTokens(user);

        const hashes_Refresh = hashRefreshTokens(refreshTokens);
        // hashes_Refresh save in database
        const save = await saveRefrshTokens(hashes_Refresh, isExist.id);
        if (!save) {
            return res.status(403).json({ message: "you account not active" });
        }
        const isPrduction = process.env.NODE_ENV === "production";
        // save access, refresh tokens in cookie
        res.cookie("refreshTokens", refreshTokens, {
            httpOnly: true,
            secure: isPrduction,
            samesite: "static",
            maxAge: 7 * 24 * 60 * 60 * 1000, // ml - 7 days
        });
        res.cookie("accessTokens", accessTokens, {
            httpOnly: true,
            secure: isPrduction,
            samesite: "static",
            maxAge: 15 * 60 * 1000, // ml - 15m
        });
        return res.status(200).json({ message: "login successfuylly", user });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};

export const refreshTokensController = async (req, res) => {
    try {
        // read refreshtokens => cookie
        const oldRefreshTokens = res.cookies?.refreshTokens;
        if (!oldRefreshTokens) {
            return res.status(401).json({ message: "you dont have access" });
        }
        // varify refresh token
        let docoded = varifyRefreshTokens(oldRefreshTokens); // secuty high

        // generate new access and refresh tokens
        const newAccessTokens = generateAccessTokens(user); // generate new tokens
        const newRefreshTokens = generateRefreshTokens(user);
        // hash new refresh tokens
        const hashedNewRefreshTokens = hashRefreshTokens(newRefreshTokens);

        const userId = Number(docoded.user.id);
        // refrsh old tokens, read user id fro old token, and rotate the refresh token
        const hashedOldRefreshTokens = hashRefreshTokens(oldRefreshTokens);
        const saveNewRefreshTokens = await rotateRefrehTokens(
            id,
            hashedOldRefreshTokens,
            hashedNewRefreshTokens,
        );

        // save in cookies 
        if (!saveNewRefreshTokens) {
            return res.status(401).json({ message: "refresh tokens is inavelid" })
        }
        const isPrduction = process.env.NODE_ENV === "production";
        // save access, refresh tokens in cookie
        res.cookie("refreshTokens", newRefreshTokens, {
            httpOnly: true,
            secure: isPrduction,
            samesite: "static",
            maxAge: 7 * 24 * 60 * 60 * 1000, // ml - 7 days
        });
        res.cookie("accessTokens", newAccessTokens, {
            httpOnly: true,
            secure: isPrduction,
            samesite: "static",
            maxAge: 15 * 60 * 1000, // ml - 15m
        });
        // send respponse
        return res.status(200).json({ message: "tokens refreshed successfully" })

        const user = await getUserById(userId);
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "internal server error" });
    }
};
