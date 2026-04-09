"use server";
import { auth } from "../auth";

export default async function headerToken() {
  const session = await auth();
  console.log(session);
  console.log(session?.user?.payload?.token);

  const token = session?.accessToken;


  const header ={
    "Accept" : "application/json",
    "Content-Type" : "application/json",
  }
  if(token){
    header["Authorization"] =`Bearer ${token}`
  }
  return header;
}
