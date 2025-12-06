import React, { useState } from 'react'

const Color = () => {
    const[color,setColor]=useState("red")

    function changeColor(){
        setColor("yellow")
    }
  return (
    <div>
        <h1>{color}</h1>
        <button onClick={changeColor}>change color</button>
        {/* <button onClick={()=>setColor("green")}>Change Color</button> */}
    </div>
  )
}

export default Color