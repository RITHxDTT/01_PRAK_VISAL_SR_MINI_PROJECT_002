import { getAllProduct } from '../../../service/product.service'
import ShopCardComponent from '../../../components/shop/ShopCardComponent'
import React from 'react'
import FilterSidebar from '../../../components/FilterSidebar'
import SearchBar from '../../../components/SearchBar'

export default async function Page({ searchParams }) {

  const query = (await searchParams)?.search || "";
  

  const getProduct = await getAllProduct();

  
  const filteredProducts = getProduct?.filter((product) =>
    product.name?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className='mb-[5%] w-full text-[black] mt-[5%] flex flex-col gap-5 justify-center items-center'>

      <div className='w-[1000px] flex justify-between items-center'>
        <div className='flex flex-col gap-2'>
          <p className='text-[25px] font-[700]'>
            Luxury beauty products
          </p>
          <p className='text-gray-600'>
            Use the filters to narrow by price and trend
          </p>
        </div>
        
  
        <SearchBar />
      </div>

      <div className='flex justify-between gap-10 mt-5'>
        <div className='h-[600px]'>
          <FilterSidebar />
        </div>

        <div className='flex gap-5 w-[750px] flex-wrap content-start'>
          {filteredProducts && filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ShopCardComponent key={product.productId} product={product} />
            ))
          ) : (
            <div className="w-full text-center py-10 text-gray-500">
              No products found matching
            </div>
          )}
        </div>
      </div>
    </div>
  );
}