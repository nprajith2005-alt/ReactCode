import React from 'react'

const Title1 = () => {
    console.log("Title Renddering");
    
  return (
    <div>
        <h1>Decrement Counter</h1>
    </div>
  )
}

export default React.memo(Title1)