import React from 'react'

function MenuPrice() {
  return (
    <div>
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
    </div>
  )
}

export default MenuPrice