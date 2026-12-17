import type {Request , Response , NextFunction} from "express"
import * as authservice from "../services/auth.service"
import { successResponse } from "shared"

export async function register(
    req : Request,
    res : Response,
    next : NextFunction
) : Promise<void> {
    try {
        const user = await authservice.registerUser(req.body)
        successResponse(res , { user } , 201)
    } catch (error) {
        next(error)
    }
}

export async function login(
    req : Request,
    res : Response,
    next : NextFunction
) : Promise<void> {
    try {
        const data = await authservice.loginUser(req.body)
        successResponse(res , data , 200)
    } catch (error) {
        next(error)
    }
}
