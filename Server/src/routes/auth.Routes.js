import express from "express";

import { validate } from "../middleware/validate.Middleware.js";
import { createUserController, login, refreshTokensController } from "../controller/auth.Controller.js";
import { createUserSchema, loginSchema } from "../validation/auth.Validation.js"

const route = express.Router();
route.post("/auth/register", validate(createUserSchema), createUserController); // the api test on postman is done!
route.post('/auth/login', validate(loginSchema), login)
route.post('/auth/refresh', refreshTokensController)
export default route;

