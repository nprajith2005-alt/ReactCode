import React, { useState } from 'react'

const LoginForm = () => {
    const [username,setUsername]=useState([]);
    const [password,setPassword]=useState([]);
    const inputs=[username,password]
    function setValid(){
        if(inputs ===("inputs")){
           alert(`Welcome ${username}`)
        }else{
           inputs==!("")
           alert("please fill fields")
        }
    }
  return (
    <div>
        <h1>Login Form</h1>
        <input className='inputs' type="text"  placeholder='Enter Your Username' />
        <input className='inputs' type="password" placeholder='Enter Your Password Here'/>
        <button onClick={setValid} type='submit'>Submit</button>
    </div>
  )
}

export default LoginForm