import headerToken from "../lib/headerToken";
export async function getBestSelling(){
    const header = await headerToken();
   try{
     const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}
/api/v1/products/top-selling`, {
        method: "GET", 
        headers :header,
        cache: 'no-store'
    })
    if(!res.ok){
        throw new Error("Failed to fetch best Selling hz", res.status)
    }
    const result = await res.json()
    return result.payload
   }
   catch(error){
    console.log("Error : ", error)
    return [];
   }
   
}