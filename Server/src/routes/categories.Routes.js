import express from "express";
import { createCategoryController, getAllCategoriesController } from "../controller/categories.Controller.js";
import { validate } from "../middleware/validate.Middleware.js";
import { categoriesSchema } from "../validation/categories.Validation.js";
import { protect } from "../middleware/protect.Middleware.js";
import { allwedRoles } from "../middleware/allowedRoles.Middleware.js";
const route = express.Router();
route.post("/category", protect, allwedRoles('admin', 'trader'), validate(categoriesSchema), createCategoryController); // the api test on postman is done!
route.get("/categories", protect, allwedRoles('admin'), getAllCategoriesController)
route.get("/approved/categories", getAllCategoriesController)
export default route;


// restful api
// restful api design pattern 