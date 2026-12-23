import express from "express";
import { createCategoryController, deleteCategoryController, getAllCategoriesController, getPendingCategoriesController, updateCategoriesStatusController, updateCategoryController } from "../controller/categories.Controller.js";
import { validate } from "../middleware/validate.Middleware.js";
import { categoriesSchema } from "../validation/categories.Validation.js";
import { protect } from "../middleware/protect.Middleware.js";
import { allwedRoles } from "../middleware/allowedRoles.Middleware.js";
const route = express.Router();
route.post("/category", protect, allwedRoles('admin', 'trader'), validate(categoriesSchema), createCategoryController); // the api test on postman is done!
route.get("/categories", protect, allwedRoles('admin'), getAllCategoriesController)
route.get(`/categories/pending`, protect, allwedRoles('admin'), getPendingCategoriesController); //params
route.get("/approved/categories", getAllCategoriesController)
route.delete('/category/:id', protect, allwedRoles("admin"), deleteCategoryController)
route.put('/category/:id', protect, allwedRoles("admin"), updateCategoryController)
route.put('/category-status/:id', protect, allwedRoles("admin"), updateCategoriesStatusController)
export default route;


// restful api
// restful api design pattern 