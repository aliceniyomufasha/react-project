import React, { useState } from 'react'

const count = () => {
    const [chowParagraph , setChowParagraph] = useState(true)
    const[click,setClicked]=useState(0)
    
    let paragraph=' Lorem, ipsum dolor sit amet consectetur adipisicing elit. Libero rerum, suscipit earum quo distinctio natus adipisci minus esse sint, voluptas quod et velit ex officia, magnam dolore quia a mod '

    if(chowParagraph) {
        paragraph = paragraph.substring(0,50) +"..."
    }

  return (
   
    <div>
    <p>{paragraph} <span className='text-red-600' onClick={() => setChowParagraph(prev => !prev )}>{chowParagraph ? "more" : "less"}</span></p>
    <button onClick={()=>setClicked(prev=>prev+2)}>{click}</button>
   
    </div>
        
  )
}

export default count



