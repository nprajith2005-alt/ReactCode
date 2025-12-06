import React, { createContext } from 'react'
import About1 from "./About1"

export const myReactContexts = createContext()

function UseContext() {
  return (
    <div>
        <myReactContexts.Provider value="megha">
            <About1/>
        </myReactContexts.Provider>
    </div>
  )
}

export default UseContext