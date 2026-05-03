import { Role, User, UserStatus } from "../../../generated/prisma/client";
import { auth } from "../../lib/auth";


interface IRegisterPatient{
  name: string;
  email: string;
  password: string
}
interface ILoginPatient {
  email: string;
  password: string
}
const registerPatient = async(payload: IRegisterPatient)=>{
 const {name, email, password} = payload;
 const data = await auth.api.signUpEmail({
  body: {
    name,
    email,
    password
  }
 })
 if(!data.user){
  throw new Error("Failed to register patient")
 }

 return data
}

const loginPatient = async(payload: ILoginPatient)=>{
   const {email, password} = payload;

   const data = await auth.api.signInEmail({
    body: {
      email,
      password
    }
   })

   if(data.user.status === UserStatus.BLOCKED){
    throw new Error("User is blocked")
   }

   if(data.user.isDeleted || data.user.status === UserStatus.DELETED){
    throw new Error("User is deleted")
   }


   return data;
}

export const authService = {
  registerPatient,
  loginPatient,
}