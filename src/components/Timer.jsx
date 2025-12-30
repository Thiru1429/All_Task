import { useEffect, useState } from "react"

const Timer = () => {
  const [timer, setTimer] = useState(0)

  useEffect(() => {
    const timeShow = setInterval(() => {
      setTimer(pre => pre + 1)
    }, 1000)

    return () => clearInterval(timeShow)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center  from-blue-100 to-indigo-200">
      
      <div className="bg-white p-10 rounded-3xl shadow-2xl text-center w-72">
        
        <h2 className="text-gray-500 text-sm uppercase tracking-wide">
          Timer
        </h2>

        <h1 className="text-6xl font-bold text-indigo-600 mt-4">
          {timer}
        </h1>

        <p className="text-gray-400 mt-2">
          Seconds
        </p>

      </div>

    </div>
  )
}

export default Timer
