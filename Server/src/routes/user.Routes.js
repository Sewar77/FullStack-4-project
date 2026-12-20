import express from "express";
import {
    deleteUserController,
    getAllUsersController,
    getPendingUsersController,
    getUserByEmailController,
    getUserByIdController,
    updateUserStatusController,
} from "../controller/users.Controller.js";
import { validate } from "../middleware/validate.Middleware.js"
import { updateUserStatusSchema } from "../validation/user.Validation.js";
import { protect } from "../middleware/protect.Middleware.js";
import { allwedRoles } from "../middleware/allowedRoles.Middleware.js"
const route = express.Router();
route.get("/users", protect, getAllUsersController);
route.get(`/user/:id`, protect, getUserByIdController); //params
route.get(`/user`, protect, getUserByEmailController); //params
route.get(`/users/pending`, protect, allwedRoles('admin'), getPendingUsersController); //params
route.delete(`/user/:id`, protect, deleteUserController); //params
route.patch(`/user/:id`, protect, validate(updateUserStatusSchema), updateUserStatusController); //params

export default route;
// clean endpoints
// ما بترك كودي للصدفة 