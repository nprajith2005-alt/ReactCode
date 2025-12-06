import React from 'react'

const EmployeeList = () => {
const items=[
    {id:1, name:"Arfan", position:"Sales"},
    {id:2, name:"Fazal", position:"Manager"},
    {id:3, name:"Abhinav", position:"Hr"}
]
  return (
    <div>
        {items.map((a)=>
        <li key={a.id}>{a.name} {a.position}</li>
        )}
    </div>
  )
}

export default EmployeeList