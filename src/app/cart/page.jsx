import ProductCardComponent from '../../components/ProductCardComponent';
// import { getOrders } from '../../service/order.service'
import { getOrders } from '../../service/order.service';
import React from 'react'
import headerToken from '../../lib/headerToken';
import SubtotalComponent from '../../components/SubtotalComponent';
import { div } from 'framer-motion/client';

export default async function page() {
  const getOrder = await getOrders();
  console.log("Is Array?", Array.isArray(getOrder));
  console.log("Data:", getOrder);
  const header = await headerToken();
  console.log("header is ", header)
  return (
    <div>
      <p className='font-[700] text-[40px] text-black ml-[13%] pt-[3%]'>Your Cart</p>
      <div className='pt-[20px] gap-5 w-[1400px]  items-center flex flex-col text-[black] '>

      
        {getOrder.map((order) => (
          <ProductCardComponent key={order.productId} product={order} />

        ))}
        <SubtotalComponent />

      </div>
    </div>

  )
}
