import { getAllProduct } from '../../../service/product.service'
import ShopCardComponent from '../../../components/shop/ShopCardComponent'
import React from 'react'
// import ProductCardComponent from '../../../components/ProductCardComponent'
import { products } from '../../../data/mockData'
import { div } from 'framer-motion/client'
import FilterSidebar from '../../../components/FilterSidebar'
// import ProductCardComponent from '../../../components/shop/ProductCardComponent';

const productMockData = products.slice(0, 10);
export default async function Page() {
  const getProduct = await getAllProduct()
  // console.log(getProduct)
  return (
    <div className='mb-[5%] w-[1400px] text-[black] mt-[5%] flex flex-col gap-5 w-[1500px] justify-center items-center'>

      <div className='w-[1000px] flex justify-between'>
        <div className='flex flex-col gap-5'>
          <p className='text-[25px] font-[700]'>
            Luxury beauty products
          </p>

          <p>
            Use the filters to narrow by price and trend
          </p>
        </div>
        <div>
          <input className='py-2 border-2 rounded-2xl px-4 border-[green] border-2' type="text" placeholder='Search by product name..' />
        </div>
      </div>

      <div className='flex justify-between gap-5'>

        <div className='h-[600px]'>
          <FilterSidebar />
        </div>

        <div className='flex gap-5 w-[700px] flex-wrap'>
          {getProduct?.map((product) => (
            <ShopCardComponent key={product.productId} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
