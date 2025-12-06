import React, { useState } from 'react'

const Changetext = () => {
    const[greeting,setGreet]=useState("hai megha")
  return (
    <div>
       <h1> {greeting}</h1>
       <button onClick={()=>setGreet("hello megha")}>change text</button>
    </div>
  )
}

export default Changetext