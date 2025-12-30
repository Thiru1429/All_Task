import { useState } from "react"

const Api = () => {

  const [apie, setApie] = useState([])

  const getvalue = async () => {
    const storeData = await fetch("https://dummyjson.com/products")
    const valuedata = await storeData.json()
    setApie(valuedata.products)
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 p-6">
        
        <div className="text-center mb-6">
          <button
            onClick={getvalue}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition">
            Load Products
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {apie.map((e, i) => (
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
                className="w-full bg-black text-white py-2 rounded-lg hover:bg-gray-800 transition">
                Add to Cart
              </button>
            </div>
          ))}
        </div>

      </div>
    </>
  )
}

export default Api
