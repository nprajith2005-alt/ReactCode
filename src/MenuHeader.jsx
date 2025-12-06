import React from 'react'

function MenuHeader() {
  return (
    <div>
      <header className="header">
                <div className="logo">DEEP NET SOFT</div>

                <nav className="nav-links">
                    <a href="">Home</a>
                    <a href="">Menu</a>
                    <a href="">Make a Reservation</a>
                    <a href="">Contact us</a>
                </nav>

                <button className="menu-btn">☰</button>
            </header>
    </div>
  )
}

export default MenuHeader