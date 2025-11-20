import { useState } from "react";

function Heading(){

const [ clink, setClicked] = useState(2)
 
    return(
<div className="flex ml-[100px] gap-x-5 text-white mb-[20px]">
    <button onClick={()=> setClicked(prev=>prev+2)}className="boder boder-2 rounded-lg bg-blue-400 py-3 px-5">-</button>
    <button className="boder boder-2 rounded-lg bg-blue-400 py-3 px-5">{clink}</button>
    <button onClick={() => setClicked(prev=>prev-2) }className="boder boder-2 rounded-lg bg-blue-400 py-3 px-5">+</button>
    
</div>



    )
}
export default Heading;