import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AxiosUsersAddUpdate = () => {
    const [users, setUsers] = useState([])
    const [username, setName] = useState("") //new user name
    const [email, setEmail] = useState("") //new user email
    const [editId, setEditId] = useState(null)
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users')
            .then((response) => { setUsers(response.data) })
            .catch((error) => { console.log(error); })
    }, [])

    function handleDelete(id) {
        axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(() => {
                alert("USER DELETED SUCCESSFULLY🚮")
                setUsers(users.filter((abc) => abc.id !== id))
            })
            .catch((error) => {
                console.log(error);
            })
    }

    //Post-add new user
    const handleAdd = () => {
        if (username.trim() === "" || email.trim() === "") {
            alert("Please Enter Name And Email")
            return
        }
        const newUser = { username, email }

        axios.post("https://jsonplaceholder.typicode.com/users", newUser)
            .then((response) => {
                alert("USER ADDED SUCCEFULLY✅🎉")
                setUsers([...users, response.data])  //add new usr to list
                setName("")
                setEmail("")
            })
            .catch((error) => console.log(error))
    }

    //EDIT FUNCTION
    function handleEdit(user) {
        setEditId(user.id)
        setName(user.username)
        setEmail(user.email)
    }

    //UPDATE FUNCTION
    function handleUpdate(){
        const updatedUser={username,email}

        axios.put(`https://jsonplaceholder.typicode.com/users/${editId}`,updatedUser)
        .then((response)=>{
            alert("USER UPDATED SUCCESSFULLY🎉")
            setUsers(users.map((u)=>(u.id===editId ? {...u,...response.data}:u)))
            setEditId(null)
            setName("")
            setEmail("")
        })
    }

    return (
        <div>
            <div>
                <input type="text" placeholder="enter name" value={username} onChange={(e) => setName(e.target.value)} />
                {" "}
                <input type="text" placeholder="enter email" value={email} onChange={(e) => setEmail(e.target.value)} />
                {" "}
                {editId ? (
                    <button onClick={handleUpdate}>update</button>
                ) : (
                    <button onClick={handleAdd}>Add</button>
                )}
            </div>
            <ul>
                {users.map((ab) => (<li key={ab.id}>{ab.username} --{ab.email}--
                    <button onClick={() => { handleEdit(ab) }}> Edit</button>
                    <button onClick={() => { handleDelete(ab.id) }}>Delete</button>
                </li>))}
            </ul>
        </div>
    )
}

export default AxiosUsersAddUpdate
