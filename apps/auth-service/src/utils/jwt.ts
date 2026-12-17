import jwt from "jsonwebtoken"
import { jwtPayload } from "../types/auth.types"
import { AppError } from "shared"

function extractSecretKey() : string {
    const secret = process.env.JWT_SECRET;

    if (!secret) {
        throw new AppError(500 , "JWT secret key is not set")
    }

    return secret
}
export function signToken(payload : jwtPayload) : string {
    const expiresIn = process.env.JWT_EXPIRES_IN as string

    return jwt.sign(payload ,extractSecretKey(), {
        expiresIn : expiresIn as jwt.SignOptions["expiresIn"],
    })
}