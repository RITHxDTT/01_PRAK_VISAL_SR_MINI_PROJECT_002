import { getAllProduct } from '../../../service/product.service'
import ShopCardComponent from '../../../components/shop/ShopCardComponent'
import React from 'react'
import ProductCardComponent from '../../../components/ProductCardComponent'
import { products } from '../../../data/mockData'
// import ProductCardComponent from '../../../components/shop/ProductCardComponent';

const productMockData = products.slice(0,10);
export default async function Page() {
  const getProduct  = await  getAllProduct()
  // console.log(getProduct)
  return (
    <div className='flex   gap-5 m-[20px]'>
        {getProduct?.map((product)=>(
          <ShopCardComponent key={product.productId} product={product} />
          // <ProductCardComponent key={product.productId} product={product}/>
        ))}
    </div>
  )
}
