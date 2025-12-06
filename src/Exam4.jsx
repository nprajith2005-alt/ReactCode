//CALCULATOR

// import React, { useState } from "react";

// export default function SimpleCalculator() {
//   const [input, setInput] = useState("");

//   const handleClick = (value) => {
//     setInput(input + value);
//   };

//   const handleClear = () => {
//     setInput("");
//   };

//   const handleEqual = () => {
//     try {
//       setInput(eval(input).toString()); // using eval for simplicity
//     } catch {
//       setInput("Error");
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <h2>React Calculator</h2>
//       <input
//         type="text"
//         value={input}
//         readOnly
//         style={styles.display}
//         placeholder="0"
//       />
//       <div style={styles.buttons}>
//         <button onClick={handleClear}>C</button>
//         <button onClick={() => handleClick("/")}>/</button>
//         <button onClick={() => handleClick("*")}>*</button>
//         <button onClick={() => handleClick("-")}>-</button>

//         <button onClick={() => handleClick("7")}>7</button>
//         <button onClick={() => handleClick("8")}>8</button>
//         <button onClick={() => handleClick("9")}>9</button>
//         <button onClick={() => handleClick("+")}>+</button>

//         <button onClick={() => handleClick("4")}>4</button>
//         <button onClick={() => handleClick("5")}>5</button>
//         <button onClick={() => handleClick("6")}>6</button>
//         <button onClick={handleEqual}>=</button>

//         <button onClick={() => handleClick("1")}>1</button>
//         <button onClick={() => handleClick("2")}>2</button>
//         <button onClick={() => handleClick("3")}>3</button>
//         <button onClick={() => handleClick("0")}>0</button>

//         <button onClick={() => handleClick(".")}>.</button>
//       </div>
//     </div>
//   );
// }

// // Basic styling
// const styles = {
//   container: {
//     width: "240px",
//     margin: "50px auto",
//     padding: "20px",
//     borderRadius: "10px",
//     backgroundColor: "#f4f4f4",
//     textAlign: "center",
//     boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
//   },
//   display: {
//     width: "100%",
//     height: "40px",
//     marginBottom: "10px",
//     fontSize: "18px",
//     textAlign: "right",
//     padding: "5px",
//   },
//   buttons: {
//     display: "grid",
//     gridTemplateColumns: "repeat(4, 1fr)",
//     gap: "10px",
//   },
// };





//TO DO LIST

// import React, { useState } from 'react'

// const ToDoList = () => {
//     const [task, setTask] = useState("") //TO STORE INPUT VALUES
//     const [tasks, setTasks] = useState([]) //TO STORE LIST OF TASK

//     function handleAddTask (){
//         if(task.trim() !==""){
//             setTasks([...tasks,task]) //ADD TASK TO LIST
//             setTask("") //CLEAR INPUTS
//         }
//     }

//       function handleDeleteTask (index){
//        const updatedTasks = tasks.filter((item,i)=> i !== index)
//        setTasks(updatedTasks)
//     }

//     return (
//         <div>
//             <h1>To Do List</h1>

//             <input type="text" name="" id="" value={task} onChange={(e) => { setTask(e.target.value) }} />

//             <button onClick={handleAddTask}>ADD</button>

//             <ul>
//                 {tasks.map((item, index)=> (
//                 <li key={index}>{item} <button onClick={()=>{handleDeleteTask(index)}}>Delete</button></li>
//                ))}
//             </ul>
//         </div>
//     )
// }

// export default ToDoList




//NAVBAR

// import React from 'react'
// import '../src/navbar.css'

// function NavbarProgram() {



//     return (

//         <nav className='navbar'>
//             <div>
//                 <h2>fanatic</h2>
//             </div>
//             <ul >
//                 <li className="active"><a href="default.asp">Home</a></li>
//                 <li><a href="news.asp">News</a></li>
//                 <li><a href="contact.asp">Contact</a></li>
//                 <li><a href="about.asp">About</a></li>
//             </ul>

//             <div>
//                 <button className="login-btn">Log in</button>
//                 <button className="get-started-btn">Get Started</button>
//             </div>
//         </nav>

//     )
// }

// export default NavbarProgram




//FETCH API

// import React, { useEffect, useState } from 'react'

// const FetchExample = () => {
//     const [photos,setPhotos]= useState([])

//     useEffect(()=>{
//         fetch('https://jsonplaceholder.typicode.com/users')
//       .then(response => response.json())
//       .then((data) => {
//       setPhotos(data)
//     })
// })
//   return (
//     <div>
//        <ul>
//         <li>{photos.map((a)=><li>{a.username}-{a.email}-{a.title}-{a.thumbnailUrl}</li> )}</li>
//        </ul>
//     </div>
//   )
// }

// export default FetchExample





//FORM TRACKING

// import React, { useState } from 'react'

// const FormTrack = () => {
//     const [text,setText] = useState ("")
//   return (
//     <div>
//         <input type="text"  placeholder='Enter Anything..' onChange={(a)=>{setText(a.target.value)}}/>
//         <p>Text Display:{text}</p>
//     </div>
//   )
// }

// export default FormTrack




//COUNTER PROGRAM

// import React, { useEffect, useState } from 'react'

// function CounterProgram2() {
//     const [count, setCount] = useState(0);

//     useEffect(()=> {
//         document.title = `Count: ${count}`;
//     }, [count]);
//   return (
//     <div style={{ textAlign:"center" , marginTop:"50px"}}>
//         <h2>Counter Example With UseEffect</h2>
//         <h3>Count: {count}</h3>
//         <button onClick={()=> setCount(count + 1)}>Increment</button>{" "}
//         <button onClick={()=> setCount(count - 1)}>Decrement</button>{" "}
//         <button onClick={() => setCount(0)}>Reset</button>
//     </div>
//   );
// }

// export default CounterProgram2






//COUNTER LIST

// import React, { useState } from 'react'

// const CounterList = () => {

//     const [numbers,setNumbers]=useState([])

//     function handleIncrement(){
//         setNumbers([...numbers, numbers.length]);
//     };

//     function handleDecrement(){
//         if(numbers.length>0){
//             numbers.pop();
//             setNumbers([...numbers])
//         }
//     };

//   return (
//     <div>
//         <h2>Numbers</h2>
//         <h3>{numbers}</h3>

//         <button onClick={handleIncrement}>+</button>
//         <button onClick={handleDecrement}>-</button>
//     </div>
//   )
// }

// export default CounterList




//AXIOS

// import React, { useEffect, useState } from 'react'
// import axios from 'axios'

// const AxiosGetPost = () => {

//     const  [user,setUsers]= useState([])

//     useEffect(()=>{
//         axios.get(`https://jsonplaceholder.typicode.com/users`)
//         .then((response)=>{setUsers(response.data)})
//         .catch((error)=>{console.log(error);})
//     },[])

//     function handleDelete(id){
//         axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
//         .then(()=>{
//             alert("Deleted Successfully")
//             setUsers(user.filter((ab)=>  ab.id !== id))
//         })
//         .catch((error) =>{
//             console.log(error)
//         })
//     }

//   return (
//     <div>
//         <ul>
//             {user.map((ab)=>( <li key={ab.id} > {ab.username},{ab.email} 
//                 <button onClick={()=> {handleDelete(ab.id)}}>delete</button>
//             </li> ))}

            
//         </ul>
//     </div>
//   )
// }

// export default AxiosGetPost