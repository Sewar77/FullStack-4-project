import Joi from "joi";
export const createUserSchema = Joi.object({
  name: Joi.string().trim().min(2).max(200).required().messages({
    "string.base": "Name must be a string",
    "string.empty": "Name can not be empty",
    "string.min": "Name must be at least 2 characters long",
    "string.max": "Name must be less than or equal to 200 characters",
    "any.required": "Name is required",
  }),
  email: Joi.string().trim().email().max(150).required().messages({
    "string.base": "Email must be a string",
    "string.empty": "Email can not be empty",
    "string.max": "Email must be less than or equal to 150 characters",
    "any.required": "Email is required",
  }),
  password: Joi.string()
    .min(8)
    .max(70)
    .pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,70}$/)
    .required()
    .messages({
      "string.base": "Password must be a string",
      "string.empty": "Password can not be empty",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be less than or equal to 70 characters",
      "any.required": "Password is required",
      "string.pattern.base":
        "Password must be 8-70 characters and contain only letters, at least on capitalletter, one small latter, numbers, and sybmole",
    }),
  confirmPassword: Joi.string().valid(Joi.ref("password")).required().messages({
    "string.base": "Confirm Password must be a string",
    "string.empty": "Confirm Password can not be empty",
    "any.only": "passwords dont match",
    "any.required": "Confirm Password is required",
  }),
  role: Joi.string()
    .valid("user", "trader")
    .required()
    .default("user")
    .messages({
      "any.only": "You miust choose you are neither user or trader",
      "any.required": "role is required",
    }),
});

export const loginSchema = Joi.object({
  email: Joi.string().trim().email().max(150).required().messages({
    "string.base": "Email must be a string",
    "string.empty": "Email can not be empty",
    "string.max": "Email must be less than or equal to 150 characters",
    "any.required": "Email is required",
  }),
  password: Joi.string()
    .min(8)
    .max(70)
    .pattern(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,70}$/)
    .required()
    .messages({
      "string.base": "Password must be a string",
      "string.empty": "Password can not be empty",
      "string.min": "Password must be at least 8 characters long",
      "string.max": "Password must be less than or equal to 70 characters",
      "any.required": "Password is required",
      "string.pattern.base":
        "Password must be 8-70 characters and contain only letters, at least on capitalletter, one small latter, numbers, and sybmole",
    }),
})