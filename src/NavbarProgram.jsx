import React from 'react'
import '../src/navbar.css'

function NavbarProgram() {



    return (

        <nav className='navbar'>
            <div>
                <h2>fanatic</h2>
            </div>
            <ul >
                <li className="active"><a href="default.asp">Home</a></li>
                <li><a href="news.asp">News</a></li>
                <li><a href="contact.asp">Contact</a></li>
                <li><a href="about.asp">About</a></li>
            </ul>

            <div>
                <button className="login-btn">Log in</button>
                <button className="get-started-btn">Get Started</button>
            </div>
        </nav>

    )
}

export default NavbarProgram