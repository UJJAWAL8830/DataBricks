import express from "express"
import {AppError, errorHandler, httpLogger, successResponse , logger} from "shared"
import authRoutes from "./routes/auth.routes"

const PORT = process.env.AUTH_PORT 
const app = express();



app.use(httpLogger)
app.use(express.json())

app.get("/health" , (_req , res) => {
    successResponse(res , {service : "auth-service"} , 200)
})

app.use("/v1/api/auth" , authRoutes)

app.use((_req , _res , next) => {
    next(new AppError(404 , "Page Not Found"))
})

app.use(errorHandler)

app.listen(PORT , () => {
    logger.info(`Auth service is running on port ${PORT}`)
})
