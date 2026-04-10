"use server";

import { registerService } from "../service/auth.service";
import { signIn, signOut } from "../auth";
// import { registerService } from "../service/auth.service";
import { isRedirectError } from "next/dist/client/components/redirect-error";
// import { error } from "node:console";


export async function loginAction(data) {
    try {
        const res = await signIn("credentials", {
            email: data.email,
            password: data.password,
            redirect: false,
        });

        if (res?.error) {
            return { error: "Invalid email or password" };
        }

        return { success: true };

    } catch (err) {
        console.error("Login Action Error");
        return { error: "Login Failed, Please try again" };
    }
}



export async function registerAction(data) {
  try {
    const res = await registerService(data);
    
    if (res?.error) return { error: res.error };
    await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirectTo: "/",
    });
  } catch (err) {
    if (isRedirectError(err)) throw err;
    console.error("Register Action Error:", err);
    return { error: "Something went wrong during registration" };
  }
}


export async function logOutAction() {
    await signOut({ redirectTo: "/login" });
}