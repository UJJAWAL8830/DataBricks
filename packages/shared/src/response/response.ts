import type {Response} from "express"

export function successResponse(
    res: Response,
    data: unknown,
    statusCode : number,
) {
    return res.status(statusCode).json({
        success : true,
        data,
    })
}

export function failResponse(
    res : Response,
    message : string,
    statusCode : 404,
) {
    return res.status(statusCode).json({
        success : false,
        message,
    })
}