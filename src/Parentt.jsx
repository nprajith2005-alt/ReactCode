//useCallback() program -Button,Count,Title all are sub components


import React, { useCallback, useState } from 'react'
import Title from './Title'
import Count from './Count'
import Button from './Button'

const Parentt = () => {
    const [count1,setcount1]=useState(0)
    const [count2,setcount2]=useState(10)

    const incrementCount1 = useCallback(()=>{
        setcount1(count1+1)
    },[count1])

    const incrementCount2= useCallback(()=>{
        setcount2(count2+1)
    },[count2])

  return (
    <div>
        <Title/> <br />
        <Count count={count1} text="Counter 1"/>
        <Button handleClick={incrementCount1}>Increment Count 1</Button>

        <Count count={count2} text="Counter 2"/>
        <Button handleClick={incrementCount2}>Increment Count 2</Button>
    </div>
  )
}

export default React.memo(Parentt)