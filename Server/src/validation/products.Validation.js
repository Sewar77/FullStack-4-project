import Joi from "joi";

export const productsSchema = Joi.object({
    name: Joi.string().min(3).trim().required().messages({
        "string.base": "Name must be a string",
        "string.empty": "Name cannot be empty",
        "string.min": "Name must be at least 4 characters long",
        "any.required": "Name is required",
    }),
    description: Joi.string().min(4).messages({
        "string.base": "Name must be a string",
        "string.min": "Name must be at least 3 characters long",
    }),
    status: Joi.string()
        .valid("approved", "rejected", "pending")
        .default("approved"),
    price: Joi.number().min(1).default(1).messages({
        "number.base": "Price must be a valid number",
        "number.min": "Price must be at least {#limit}",
        "any.required": "Price is a required field",
    }),
    stock: Joi.number().min(0).default(1).messages({
        "number.base": "stock must be a valid number",
        "number.min": "stock must be at least {#limit}",
        "any.required": "Price is a required field",
    }),
    image_url: Joi.string().messages({
        "string.base": "Name must be a string",
    }),
    category_id: Joi.number().required().messages({
        "number.base": "Category ID must be a number",
        "any.required": "Category ID is required",
    }),
    created_by: Joi.number().required().messages({
        "number.base": "Created by must be a number",
        "any.required": "Created by is required",
    }),
});
