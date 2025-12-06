import React from 'react'
import Home from './Home'
import { Link } from 'react-router-dom'
import '../src/navbar.css'

const Website = () => {
    return (
        <div>
            
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/contact">Contact</Link></li>
                
            </ul>
        </div>
    )
}

export default Website