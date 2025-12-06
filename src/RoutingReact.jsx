import React, { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import ShowHideText from './ShowHideText'
import TimerCount from './TimerCount'
import ToDoList from './ToDoList'

function RoutingReact() {
  return (
    <div>
        <BrowserRouter>

    <Link to='/'>List</Link> {" "}
    <Link to='/home'>TimerCount</Link>
    <Link to='/about'>ToDoList</Link>

            <Routes>
                <Route path='/' element={<ShowHideText/>}></Route>
                <Route path='/home' element={<TimerCount/>}></Route>
                <Route path='/about' element={<ToDoList/>}></Route>
            </Routes>
        </BrowserRouter>
    </div>
  )
}

export default RoutingReact