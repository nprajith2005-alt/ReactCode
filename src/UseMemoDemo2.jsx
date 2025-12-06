import React, { useMemo, useState } from 'react'

const UseMemoDemo2 = () => {
    const [search,setSearch]=useState("");

   let arr=["megha" , "rahul" ,"asha", "anu", "kiran" , "manu", "sara"];

    const filteredUsers = useMemo(()=>{
        return arr.filter((arr)=>arr.toLowerCase().includes(search.toLowerCase())
    );
    },[search]);
  return (
    <div>
        <h1>useMemo Filter Example</h1>
        <input type="search" placeholder='Search User...' />
        <br />
         <ul>
           {filteredUsers.map((arr,index)=> (
            <li key={index}>{arr}</li>
           ))}
         </ul>
    </div>
  )
}

export default UseMemoDemo2