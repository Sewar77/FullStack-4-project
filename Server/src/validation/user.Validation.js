import Joi from "joi"

export const updateUserStatusSchema = Joi.object({
    newStatus: Joi.string()
        .valid("approved", "rejected", "pending")
        .default("approved").messages({
            "any.only": "status should be one of: pending, rejected, approved"
        })

})

export const updateUserRoleSchema = Joi.object({
    newRole: Joi.string()
        .valid("admin", "trader", "user")
        .default("user").messages({
            "any.only": "role should be one of: user, trader, admin"
        })

})