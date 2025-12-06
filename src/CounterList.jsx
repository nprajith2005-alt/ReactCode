import React, { useState } from 'react'

const CounterList = () => {

    const [numbers,setNumbers]=useState([])

    function handleIncrement(){
        setNumbers([...numbers, numbers.length]);
    };

    function handleDecrement(){
        if(numbers.length>0){
            numbers.pop();
            setNumbers([...numbers])
        }
    };

  return (
    <div>
        <h2>Numbers</h2>
        <h3>{numbers}</h3>

        <button onClick={handleIncrement}>+</button>
        <button onClick={handleDecrement}>-</button>
    </div>
  )
}

export default CounterList