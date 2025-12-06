import React, { useState } from 'react'

const ToDoList = () => {
    const [task, setTask] = useState("") //TO STORE INPUT VALUES
    const [tasks, setTasks] = useState([]) //TO STORE LIST OF TASK

    function handleAddTask (){
        if(task.trim() !==""){
            setTasks([...tasks,task]) //ADD TASK TO LIST
            setTask("") //CLEAR INPUTS
        }
    }

      function handleDeleteTask (index){
       const updatedTasks = tasks.filter((item,i)=> i !== index)
       setTasks(updatedTasks)
    }

    return (
        <div>
            <h1>To Do List</h1>

            <input type="text" name="" id="" value={task} onChange={(e) => { setTask(e.target.value) }} />

            <button onClick={handleAddTask}>ADD</button>

            <ul>
                {tasks.map((item, index)=> (
                <li key={index}>{item} <button onClick={()=>{handleDeleteTask(index)}}>Delete</button></li>
               ))}
            </ul>
        </div>
    )
}

export default ToDoList