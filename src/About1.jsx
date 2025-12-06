import React, { useContext } from 'react'
import { myCounterContext } from './ContextProgram'
import './cssstyling.css'

const About1 = () => {

  const {count,setCount} = useContext(myCounterContext)
  return (
    <div>
        <h1 style={{color:"red"}}>Welcome To About Us Page {count}</h1>
        <h2 className='head'>Good Morning</h2>
        <h3 className='text-center'>Happy To See You</h3>
        <button onClick={()=>{setCount(count+1)}}>+</button>
        <button onClick={()=>{setCount(count-1)}}>-</button>
    </div>
  )
}

export default About1