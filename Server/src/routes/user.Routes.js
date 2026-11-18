import express from "express";
import {
    deleteUserController,
    getAllUsersController,
    getUserByEmailController,
    getUserByIdController,
    updateUserStatusController,
} from "../controller/users.Controller.js";
import { validate } from "../middleware/validate.Middleware.js"
import { updateUserStatusSchema } from "../validation/user.Validation.js";
const route = express.Router();
route.get("/users", getAllUsersController);
route.get(`/user/:id`, getUserByIdController); //params
route.get(`/user`, getUserByEmailController); //params

route.delete(`/user/:id`, deleteUserController); //params
route.patch(`/user/:id`, validate(updateUserStatusSchema), updateUserStatusController); //params

export default route;
// clean endpoints
// ما بترك كودي للصدفة 