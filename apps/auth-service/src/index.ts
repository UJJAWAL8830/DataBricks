import express from "express"
import {config} from "dotenv"
import {resolve} from "node:path"
import {AppError, errorHandler, httpLogger, successResponse , logger} from "shared"

const envPath1 = resolve(process.cwd() , ".env")
const envPath2 = resolve(process.cwd() , "../../.env")

config({path : envPath1})
config({path : envPath2})

const PORT = process.env.AUTH_PORT 
const app = express();



app.use(httpLogger)
app.use(express.json())

app.get("/health" , (_req , res) => {
    successResponse(res , {service : "auth-service"} , 200)
})

app.use((_req , _res , next) => {
    next(new AppError(404 , "Page Not Found"))
})

app.use(errorHandler)

app.listen(PORT , () => {
    logger.info(`Auth service is running on port ${PORT}`)
})
