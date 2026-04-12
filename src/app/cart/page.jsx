
import { getOrder } from '../../service/order.service'
// import { createOrder } from '../../service/order.service';
import React from 'react'
import SubtotalComponent from '../../components/SubtotalComponent';
// import {CartItemComponent} from '../../components/cart/CartItemComponent'
import CartItemComponent from '../../components/cart/CartItemComponent';

export default async function page() {
  const orders = await getOrder();
  return (
    <div>
      <p className='font-[700] text-[40px] text-black ml-[13%] pt-[3%]'>Your Cart</p>
      <div className='pt-[20px] gap-5 w-[1400px]  items-center flex flex-col text-[black] '>

        {orders?.map((getOrder)=>(
          <CartItemComponent key={getOrder.parentOrderId || index} item={getOrder} />
        ))}
       
        <SubtotalComponent />

      </div>
    </div>

  )
}
