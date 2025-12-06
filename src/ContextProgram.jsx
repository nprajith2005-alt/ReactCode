import React, { createContext, useState } from 'react'
import About1 from './About1'

export const myCounterContext= createContext()

function ContextProgram() {

    const [count,setCount]= useState(0)
  return (
    <div>
        <myCounterContext.Provider value={{count,setCount}}>
        <About1/>
        </myCounterContext.Provider>

    </div>
  )
}

export default ContextProgram