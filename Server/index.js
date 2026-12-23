import express from "express"
import dotenv from "dotenv"
import categoryRoutes from "./src/routes/categories.Routes.js"
import productRoutes from "./src/routes/products.Routes.js"
import userRoutes from "./src/routes/user.Routes.js"
import authRoutes from "./src/routes/auth.Routes.js"
import cors from "cors"
import cookieParser from "cookie-parser"
import helmet from "helmet"
import traderRoutes from "./src/routes/trader.Routes.js"
dotenv.config()

const app = express()

app.use(helmet())
app.use(cors({
    origin: "http://localhost:5173",
    methods: ['PUT', 'GET', 'POST', 'DELETE', 'PATCH'],
    credentials: true
}))
app.use(express.json()); // it should json format
app.use(cookieParser())
const port = process.env.PORT;

app.use('/api', categoryRoutes)
app.use('/api', authRoutes)
app.use('/api', userRoutes)
app.use('/api', productRoutes)
app.use('/api', traderRoutes)

app.listen(port, () => {
    console.log("server is working")
})


