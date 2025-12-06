import React from 'react'

const Button1 = ({handleClick,children}) => {
        console.log(`rendering button - `,children);

  return (
    <div>
        <button onClick={handleClick}>{children}</button>
    </div>
  )
}

export default React.memo(Button1)