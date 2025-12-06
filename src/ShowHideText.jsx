import React, { useState } from 'react'

const ShowHideText = () => {
    const [label, setLabel] = useState("Hide Text")
    const [message, setMessage] = useState("Hello React Learner")
    function change(){
        if(message === ""){
            setMessage("Hello React Learners")
            setLabel("Hide Text")
        }else{
            setMessage("")
            setLabel("Show Text")
        }
    }
    return (
        <div>
            <h1>{message}</h1>
            <button onClick={change}>{label}</button>
        </div>
    )
}

export default ShowHideText