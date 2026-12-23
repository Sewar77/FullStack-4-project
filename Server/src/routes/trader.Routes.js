import express from "express";
import { validate } from "../middleware/validate.Middleware.js";
import { protect } from "../middleware/protect.Middleware.js";
import { allwedRoles } from "../middleware/allowedRoles.Middleware.js";
import { getTraderCategoriesController, getTraderProductsController } from "../controller/trader.Controller.js";

const route = express.Router();

route.get("/trader/products", protect, allwedRoles('trader'), getTraderProductsController) // admin only 
route.get("/trader/categories", protect, allwedRoles('trader'), getTraderCategoriesController)

export default route;
// clean endpoints