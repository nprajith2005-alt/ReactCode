import React from 'react'
import useCount from './useCount'

function CustomCounter() {
    const {count,increment,decrement}=useCount()
  return (
    <div>
        <h1>{count}</h1>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
    </div>
  )
}

export default CustomCounter