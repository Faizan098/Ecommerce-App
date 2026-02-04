import React, { useState } from 'react'
import SearchFilter from '../components/SearchFilter'
import CategoryFilter from '../components/CategoryFilter'
import { useCart } from '../context/CartContext'
import ProductCard from '../components/ProductCard'

const ProductList = () => {
    const {products} = useCart();
    // console.log(products,"products")
    const [searchTerm,setSearchTerm] = useState("")
    const [selectedCatgeory,setSelectedcategory] = useState("All")

    const filterProducts = products.filter((item) => {
        const matchResult = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesCategory = selectedCatgeory == "All" || item.category === selectedCatgeory
        return matchResult && matchesCategory
    })
    console.log(filterProducts,"fileter")
  return (
    <div className='container px-4 py-4 mx-auto'>
        <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        <CategoryFilter selectedCatgeory={selectedCatgeory} setSelectedcategory={setSelectedcategory}/>

        <h2 className="text-2xl font-extrabold mx-auto px-4 md:px-4 pt-4">Featured Gear ({products.length} Items)</h2>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 justify-center items-center">
            {
               filterProducts.map((item) => (
                    <>
                        <ProductCard key={item.id + "products"} item={item}/>
                    </>
                ))
            }

        </div>
    </div>
  )
}

export default ProductList