import React, { useState } from 'react'

const FormTrack = () => {
    const [text,setText] = useState ("")
  return (
    <div>
        <input type="text"  placeholder='Enter Anything..' onChange={(a)=>{setText(a.target.value)}}/>
        <p>Text Display:{text}</p>
    </div>
  )
}

export default FormTrack