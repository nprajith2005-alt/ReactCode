import React from 'react'
import { Link } from 'react-router-dom'

function SignUpPage() {
  return (
    <div>
         <h1>Sign Up</h1>
        <input type="text" name="" id="" placeholder='Enter Name' /><br />
        <input type="text" name="" id="" placeholder='Enter Password'/><br />
        <span>Already Have An Account? <Link to='/login'>Login Now</Link><span/>
        </span>

    </div>
  )
}

export default SignUpPage