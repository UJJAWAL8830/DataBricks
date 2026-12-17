import {Request , Response  , NextFunction } from "express";
import {AppError} from "./AppError.js";
import {logger} from "../logger/logger.js";

export function errorHandler(
    err : unknown,
     _req : Request, 
     res : Response,
     _next : NextFunction 
    ) {
        if (err instanceof AppError) {
            return res.status(err.statusCode).json({
                success : false,
                message : err.message
            })
        }

        logger.error(err);

        return res.status(500).json({
            success: false,
            message : "Internal Server Error"
        })
    }