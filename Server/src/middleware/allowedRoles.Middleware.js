export const allwedRoles = (...roles) => {
    return (req, res, next) => {
        try {
            if (!res.user) {
                return res.status(401).json({ message: "authentication required!" })
            }
            if (!roles.includes(req.user.role)) {
                return res.status(403).json({ message: "you dont have permessions" })
            }
            next()
        } catch (error) {
            console.log(error)
            return res.status(500).json({ message: "internal server error" })
        }
    }
}