import express from "express";

import { validate } from "../middleware/validate.Middleware.js";
import { authMe, createUserController, login, refreshTokensController } from "../controller/auth.Controller.js";
import { createUserSchema, loginSchema } from "../validation/auth.Validation.js"
import { protect } from "../middleware/protect.Middleware.js";

const route = express.Router();
route.post("/auth/register", validate(createUserSchema), createUserController); // the api test on postman is done!
route.post('/auth/login', validate(loginSchema), login)
route.post('/auth/refresh', refreshTokensController)
route.get('/auth/me', protect, authMe)
export default route;

