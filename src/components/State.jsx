import { useState } from "react"


const State = () => {
    const [click , setClicked] = useState(0)
  return (
    <div>
     <h1 onClick={() =>alert("alice muranzi se ?")} className="p-12 text-2xl">alice</h1>
     <div className="flex space-x-5 p-6 mb-4">
        <button onClick={()=> setClicked (prev =>prev-2)} className="border rounded-lg px-3 py-2 text-green-500 bg-gray-100">-</button>
          <button className="border rounded-lg px-3 py-2 text-green-500 bg-gray-100">{click}</button>
            <button onClick={()=> setClicked(x =>x+3)} className="border rounded-lg px-3 py-2 text-green-500 bg-gray-100">+</button>
     </div>
  
    </div>
  )
}

export default State
