import React, { useEffect, useState } from 'react'
import axios from 'axios'

const AxiosGetPost = () => {

    const  [user,setUsers]= useState([])

    useEffect(()=>{
        axios.get(`https://jsonplaceholder.typicode.com/users`)
        .then((response)=>{setUsers(response.data)})
        .catch((error)=>{console.log(error);})
    },[])

    function handleDelete(id){
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
        .then(()=>{
            alert("Deleted Successfully")
            setUsers(user.filter((ab)=>  ab.id !== id))
        })
        .catch((error) =>{
            console.log(error)
        })
    }

  return (
    <div>
        <ul>
            {user.map((ab)=>( <li key={ab.id} > {ab.username},{ab.email} 
                <button onClick={()=> {handleDelete(ab.id)}}>delete</button>
            </li> ))}

            
        </ul>
    </div>
  )
}

export default AxiosGetPost