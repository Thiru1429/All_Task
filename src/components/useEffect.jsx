import { useEffect, useState } from "react"

const UseEffect = () => {
const[autoapi,setAutoapi]=useState([])
const getvalue= async()=>{
  const fetchvalue=await fetch("https://dummyjson.com/products")
  const values=await fetchvalue.json()
  setAutoapi(values.products)
}
 
useEffect(()=>{
 (async()=>{
  getvalue()
 })()
},[])

  return (
   <>
   <div className="min-h-screen bg-gray-100 p-6"> 
  
        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {autoapi.map((e, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition">
              <h1 className="text-xl font-bold text-gray-800 mb-2">
                {e.title}
              </h1>

              <p className="text-sm text-gray-500 mb-3">
                Category: {e.category}
              </p>

              <h2 className="text-lg font-semibold text-green-600 mb-4">
                ₹ {e.price}
              </h2>

              <button
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition" >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

      </div>
   </>
  )
}

export default UseEffect
