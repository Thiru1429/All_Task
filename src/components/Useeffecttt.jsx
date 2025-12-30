import { useEffect, useState } from "react"

const Useeffecttt = () => {
    const [effect,setEffect] = useState([])
    const handleclick = async() => {
        const fetchapi = await fetch("https://dummyjson.com/carts")
        const storedata = await fetchapi.json()
        const alldata = storedata.carts.flatMap(list => list.products)
        setEffect(alldata)
    }
    useEffect(()=>{
        (async()=>{
            handleclick()
        })()
    },[])
  return (
    <>
    <div className="min-h-screen bg-gray-100 px-6 py-10">
        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {effect.map((e) => (
            <div
              key={e.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              {/* Image */}
              <img
                src={e.thumbnail}
                alt={e.title}
                className="w-full h-48 object-cover"
              />

              {/* Content */}
              <div className="p-5 space-y-2">
                <h2 className="text-lg font-bold text-gray-800 line-clamp-1">
                  {e.title}
                </h2>

                <p className="text-sm text-gray-500">
                  Quantity: <span className="font-medium">{e.quantity}</span>
                </p>

                <p className="text-sm text-gray-600">
                  Price: ₹{e.price}
                </p>

                <p className="text-lg font-semibold text-green-600">
                  Total: ₹{e.discountedTotal}
                </p>

                <button className="w-full mt-4 bg-orange-500 text-white py-2 rounded-lg font-semibold hover:bg-orange-600 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </>
    )
}

export default Useeffecttt
