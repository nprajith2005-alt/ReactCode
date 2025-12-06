import React, { useCallback, useState } from 'react'
import Title1 from './Title1'
import Button1 from './Button1'
import Count from './Count'

const UseCallback = () => {
    const [count1,setcount1] = useState(0)
    const [count2,setcount2] = useState(10)

    const decrementCount1=useCallback(()=>{
        setcount1(count-1)},[count1])

    const decrementCount2=useCallback(()=>{
        setcount2(count-1)
    },[count2])

  return (
    <div>
        <Title1/>
        <Count count={count1} text="Decrement Counter 1"/>
        <Button1 handleClick={decrementCount1}>Decrement Button 1</Button1>


    </div>
  )
}

export default React.memo(UseCallback)