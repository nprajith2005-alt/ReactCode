import React from 'react'
import { Link } from 'react-router-dom'

function LoginPage() {
  return (
    <div>
        <h1>Sign In</h1>
        <input type="text" name="" id="" placeholder='Enter Name' /><br />
        <input type="text" name="" id="" placeholder='Enter Password'/><br />
        <span>Don't Have An Account? <Link to='/signup'>Sign Up Now</Link></span>

    </div>
  )
}

export default LoginPage