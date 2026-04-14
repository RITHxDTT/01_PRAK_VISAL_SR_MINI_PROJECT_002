
import headerToken from "../lib/headerToken";

export async function createOrder(productId) {
  const headers = await headerToken();
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/orders`, {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
       
        orderDetailRequests: [
          {
            productId: productId,
            orderQty: 1
          }
        ]
      })
    });

    if (!res.ok) {
      const errorText = await res.text(); 
      console.error("Server raw error:", errorText);
      throw new Error("Failed to create order");
    }

    const result = await res.json();
    return result; 
  } catch (error) {
    console.error("Service Error:", error);
    throw error;
  }
}

export async function getOrder(){
    const headers = await headerToken();
   try{
     const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/orders`,{
        method: 'GET', 
        headers: headers,
        cache: 'no-store'
    })
    if(!res.ok){
        throw new Error("Failed to fetch order hz", res.status)
    }
    const result = await res.json();
    // return result.payload.orderDetailsResponse || []
   const allItems = result.payload.flatMap(order => 
      (order.orderDetailsResponse || []).map(detail => ({
        ...detail, parentOrderId: order.orderId 
      }))
    );
    return allItems;
   }
   catch(error){
    console.log("Error message: ", error)
    return []
   }

}

export async function deleteOrder({id}){
     const headers = await headerToken();
   try{
     const res = await fetch(`${process.env.NEXT_PUBLIC_AUTH_BASE_URL}/api/v1/orders/${id}`,{
        method: 'DELETE', 
        headers: headers,
        cache: 'no-store'
    })
    if(!res.ok){
        throw new Error("Failed to delete order", res.status)
    }
    const result = await res.json();
    // return result.payload.orderDetailsResponse || []
    return result.payload.orderDetailsResponse;
   }
   catch(error){
    console.log("Error message: ", error)
    return []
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
