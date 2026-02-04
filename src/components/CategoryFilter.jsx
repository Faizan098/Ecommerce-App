import React from 'react'
import { Tag } from 'lucide-react'
import { initialProducts } from '../data/product';



const CategoryFilter = ({setSelectedcategory,selectedCatgeory}) => {
    const availableProducts = [
    "All", ...new Set(initialProducts.map((item) => item.category))
]

// console.log(availableProducts,"ava")
    // const selectedcatgeory = "Phone"
    return (
        <>
            <div className='flex flex-wrap gap-3 border-b border-gray-800 pb-6'>
                <Tag className="w-5 h-5 text-orange-500 mt-2 mr-2 hidden sm:block" />
                {
                    availableProducts.map((item) => (
                        <>
                        <button key={item} onClick={() => setSelectedcategory(item)} className={`px-5 py-2 text-sm font-bold rounded-full transition duration-200 shadow-md ${selectedCatgeory == item ? "bg-orange-600 text-white shadow-orange-800/50" : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-orange-400 border border-gray-700" }`}>{item}</button>
                        
                        </>
                    ))
                }

            </div>

        </>
    )
}

export default CategoryFilter