import Joi from "joi"

export const updateUserStatusSchema = Joi.object({
    newStatus: Joi.string()
        .valid("approved", "rejected", "pending")
        .default("approved").messages({
            "any.only": "status should be one of: pending, rejected, approved"
        })

})