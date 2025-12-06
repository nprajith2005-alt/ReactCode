import React, { useEffect, useState } from 'react'

const UseEffect = () => {
    const [users, setUsers] = useState([])

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then((data) => {
                setUsers(data)
            })
        })
        return (
            <div>
                <ul>
                    <li> {users.map((a)=> <li>{a.username} - {a.email}</li>)}

                    </li>
                </ul>
            </div>
        )
    }

export default UseEffect