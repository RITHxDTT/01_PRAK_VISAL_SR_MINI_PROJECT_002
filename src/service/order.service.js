

import { error } from "node:console";
import headerToken from "../lib/headerToken";
import toast from "react-hot-toast";
// import { products } from "@/data/mockData";



export async function getOrders(){
    const header = await headerToken();
   try{
     const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/orders`,{
        method: "GET", 
        headers :header,
        cache: 'no-store'
    })
    if(!res.ok){
        throw new Error("Failed to fetch order hz", res.status)
    }
    const result = await res.json()
    return result.payload.orderDetailsResponse || []
   }
   catch(error){
    console.log("Error : ", error)
    return [];
   }
   
}


// export async function addCartCount(id, qty = 1){
//     const header = await headerToken()

//     try{
//         const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/orders`, {
//             method: "POST",
//             headers: header,
//             body: JSON.stringify({
//                 productId: id,
//                 orderQty: qty
//             })
            
            
//         })

//         if(!res.ok){
//             throw new error("can't post with that data")
          
//         }
//         toast.success("Success Add to Cart")

//         const result = await res.json();
//         return result.orderDetailRequests;
//     }
//     catch(error){
//        console.log(" error : " , error)
//     }

// }
