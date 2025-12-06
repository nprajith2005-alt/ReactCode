import React from 'react'
import "./menu.css";

export default function MenuPages() {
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


            <section
                className="hero"
                style={{
                    backgroundImage:
                        "url('')",
                }}
            >
                <h1 className="hero-title">MENU</h1>

                <p className="hero-subtitle">
                    Classic takes on a list of curated, signature food, drinks, and brunch.
                </p>

                <div className="hero-buttons">
                    <button className="hero-btn">Food</button>
                    <button className="hero-btn">Drinks</button>
                    <button className="hero-btn">Brunch</button>
                </div>
            </section>


            <section className="menu-section">
                <h2 className="section-title">APPETIZERS</h2>

                <div className="menu-grid">
                    {[
                        { name: "Fried Red Snapper Bites", price: "$18" },
                        { name: "Corn Ribs", price: "$12" },
                        { name: "Fire Cracker Salmon", price: "$20" },
                        { name: "Lamb Chops", price: "$26" },
                        { name: "Oxtail Pizza", price: "$24" },
                        { name: "Fried Cauliflower", price: "$10" },
                        { name: "Whole Wings", price: "$12" },
                        { name: "Crab Cake", price: "$24" },
                    ].map((item, i) => (
                        <div className="menu-item" key={i}>
                            <span>{item.name}</span>
                            <span className="price">{item.price}</span>
                        </div>
                    ))}
                </div>
            </section>



            <section className="menu-section">
                <h2 className="section-title">SALADS</h2>

                <div className="menu-list">
                    <div className="menu-item">
                        <span>House Salad</span>
                        <span className="price">$6</span>
                    </div>

                    <div className="menu-item">
                        <span>Caesar Salad</span>
                        <span className="price">$9</span>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-brand">DEEP NET SOFT</div>
                <p>Find us: Indiqube OYP, Kochi</p>
                <p>Email: info@deepnetsoft.com</p>
                <p>Phone:+91 1234567890</p>
                <p className="copyright">
                    © 2025 Deepnetsoft Solutions. All rights reserved.
                </p>
            </footer>

        </div>
       )
}
