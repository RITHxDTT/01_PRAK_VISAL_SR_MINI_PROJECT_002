"use client";
import React from 'react';
import Image from 'next/image';
import { Minus, Plus } from 'lucide-react';
// import {  deleteOrder } from '../../service/order.service';
import { deleteOrder } from '../../service/order.service';
// import { useRouter } from 'next/router';
import toast from 'react-hot-toast';



export default function CartItemComponent({ item }) {
  const { orderQty, productName, orderTotal, productId , parentOrderId } = item;
  const totalItemPrice = item.price * item.quantity;
  // const router = useRouter();
  
  const handlerdelete = async ()=>{
    const deleteCart = await deleteOrder({id: parentOrderId})
    if(deleteCart){
      toast.success("deleted success")
      window.location.reload();
      // router.refresh()
    }
    else{
      toast.error("failed to remove")
    }
  }

  return (
    <div className="flex w-[1010px] items-center justify-between rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">

      <div className="flex items-center gap-4">
        <div className="relative h-20 w-20 overflow-hidden rounded-xl bg-gray-50 p-2">
          <Image
            src='https://tse3.mm.bing.net/th/id/OIP.JEKQdmcGDJIcjogMJy17UgHaE8?rs=1&pid=ImgDetMain&o=7&rm=3'
            alt={productName}
            fill
            className="object-contain"
          />
        </div>

        <div className='flex flex-col'>
          <div className="flex flex-col gap-1">
            <h3 className="font-bold text-gray-900">{item.name}</h3>
            <p className="text-sm font-medium text-gray-500">
              {productName} 
            </p>
          </div>
          <div className="flex flex-col gap-1">
            <h3 className="font-bold text-gray-900">{item.name}</h3>
            <p className="text-sm font-medium text-gray-500">
              ${orderTotal} each
            </p>
          </div>
        </div>
      </div>

      {/* Right Section: Quantity and Price */}
      <div className="flex flex-col items-end gap-3">
        {/* Quantity Toggle */}
        <div className="flex items-center gap-4 rounded-full bg-gray-100 px-3 py-1">
          <button className="text-gray-500 transition hover:text-gray-900">
            <Minus size={14} strokeWidth={3} />
          </button>
          <span className="text-sm font-bold text-gray-900">{item.orderQty}</span>
          <button className="text-gray-500 transition hover:text-gray-900">
            <Plus size={14} strokeWidth={3} />
          </button>
        </div>

        {/* Total Price and Remove */}
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">
            ${orderTotal}
          </p>
          <button onClick={handlerdelete} className="hover:cursor-pointer text-xs font-semibold text-red-500 hover:text-red-600">
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}