import express from "express"
import dotenv from "dotenv"
import categoryRoutes from "./src/routes/categories.Routes.js"
import productRoutes from "./src/routes/products.Routes.js"
import userRoutes from "./src/routes/user.Routes.js"
dotenv.config()

const app = express()
app.use(express.json());
const port = process.env.PORT;

app.use('/api', categoryRoutes)
app.use('/api', userRoutes)
app.use('/api', productRoutes)

app.listen(port, () => {
    console.log("server is working")
})


