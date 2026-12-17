import {publicUser, User} from "../types/auth.types.js"

export function convertToPublicUser (user : User) : publicUser{

    return {
        id : user.id,
        name : user.name,
        email : user.email,
        role : user.role,
        createdAt : user.created_at,
    }
}
