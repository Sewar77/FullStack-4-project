import express from "express";
import { validate } from "../middleware/validate.Middleware.js";
import { productsSchema } from "../validation/products.Validation.js";
import { createProductController, deleteProductController, getAllApprovedProductsController, getAllProductsController, getPendingProductsController, getProductByCategoryNameController, getProductByIdController } from "../controller/products.Controller.js";
import { protect } from "../middleware/protect.Middleware.js";
import { allwedRoles } from "../middleware/allowedRoles.Middleware.js";

const route = express.Router();

route.post("/product", protect, allwedRoles('admin', 'trader'), validate(productsSchema), createProductController); // the api test on postman is done!
route.get("/products", protect, allwedRoles('admin'), getAllProductsController) // admin only 
route.get("/approved/products", getAllApprovedProductsController)
route.get(`/products/pending`, protect, allwedRoles('admin'), getPendingProductsController); //params
route.get("/category/:name/products", getProductByCategoryNameController)
route.get(`/product/:id`, getProductByIdController) //params
route.delete(`/product/:id`, protect, allwedRoles('admin'), deleteProductController) //params
export default route;
// clean endpoints