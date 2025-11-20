import React, { useState } from 'react'

const Hello = () => {
    const [chowparagraph, setChowParagraph]=useState(true)

    let paragraph='Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magni quisquam omnis facilis, temporibus ex voluptate! Pariatur suscipit debitis ducimus odit, mollitia saepe nihil consequuntur ullam quidem sequi autem, soluta itaque.'
    if(chowparagraph)
        paragraph=paragraph.substring(0,10)+"..."
  return (
    <div>
     <p className='text-blue-800'>{paragraph}<span onClick={()=> setChowParagraph(prev=>!prev)} className='text-green-400                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            '>{chowparagraph ? "more":"show"}</span></p>   
        
    </div>
    
  )
}

export default Hello
