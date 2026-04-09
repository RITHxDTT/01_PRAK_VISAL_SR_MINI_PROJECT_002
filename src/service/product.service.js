
import headerToken from "../lib/headerToken"
export async function getAllProduct(){
    const header = await headerToken();
   try{
     const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products`, {
        method: "GET", 
        headers :header,
        cache: 'no-store'
    })
    if(!res.ok){
        throw new Error("Failed to fetch product hz", res.status)
    }
    const result = await res.json()
    return result.payload
   }
   catch(error){
    console.log("Error : ", error)
    return [];
   }
   
}

export async function viewProduct(id) {
    try {
        const headers = await headerToken();
        const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/products/${id}`, {
            method: "GET",
            headers: headers,
            cache: 'no-store'
        });

        if (!res.ok) {
            console.error(`Failed to fetch product ${id}:`, res.status);
            return null; 
        }

        const result = await res.json();
       
        return result?.payload; 
    } catch (error) {
        console.error("Error in viewProduct:", error);
        return null;
    }
}