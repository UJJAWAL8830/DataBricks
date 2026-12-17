import { AppError } from "shared";
import type { RegisterInput, loginInput } from "../schemas/auth.schemas.js";
import { createUser, findByEmail } from "../repository/user.repo.js";
import bcrypt from "bcryptjs";
import { convertToPublicUser } from "../utils/auth.utlils.js";
import { signToken } from "../utils/jwt.js";
import { LoginResult, publicUser } from "../types/auth.types.js";

export async function registerUser(input: RegisterInput) : Promise<publicUser> {
  const existingUser = await findByEmail(input.email);

  if (existingUser) {
    throw new AppError(409, "Email Already Registered!!");
  }

  const password_hash = await bcrypt.hash(input.password, 10);
  const user = await createUser({
    name: input.name,
    email: input.email,
    password_hash: password_hash,
    role: "USER",
  });

  //optional for sending user data to client 
  return convertToPublicUser(user)
}

export async function loginUser(input : loginInput) : Promise<LoginResult>  {
    const user = await findByEmail(input.email)

    if (!user) {
        throw new AppError(401 , "Invalid email or Password")
    }

    const validPass = await bcrypt.compare(input.password , user.password_hash)

    if (!validPass) {
        throw new AppError(401 , "Invalid email or Password")
    }

    const token = signToken({userId : user.id , role : user.role})

    return {
        token,
        user : convertToPublicUser(user)
    }

}



