
import headerToken from "@/lib/headerToken";

export async function addCart(){
    const header = await headerToken();

    const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/orders`,  {
        method:"POST",
        headers: "header",
        cache: 'no-store'
    }) 
     if(!res.ok){
        throw new Error("Failed to fetch product hz", res.status)
    }
    const result = await res.json()
    return result.payload
}
