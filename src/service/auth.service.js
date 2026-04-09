import Email from "next-auth/providers/email";
import { error } from "node:console";

export async function loginService(req){
    const user ={
        email : req.email,
        password: req.password
    }

    const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/auths/login`,
        {
            method: "POST",
            headers:{
                "Content-Type" : "application/json"
            },
            body: JSON.stringify(user)
        }
    )
    const login = await res.json();

    return login;
}

export async function registerService(data){
    

     const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/auths/register`,
       { 
          method: "POST",
          headers:{
            "Content-Type" : "application/json"
          },
          body: JSON.stringify(data)
       }

      ) 
      const result = await res.json();
      if(!result.ok){
        return{
            error: res?.message || "Failed to register"
        };
      }
      return result
}