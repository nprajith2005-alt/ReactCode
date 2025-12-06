import React from 'react'

const ProductList = () => {
    const items = [
        { id: 1, name: "BOOK", price: "59", category: "STUDY", brand: "CLASSMATES" },
        { id: 2, name: "PEN", price: "10", category: "STUDY", brand: "NATARAJ" },
        { id: 3, name: "SHOE", price: "1999", category: "FASHION", brand: "NIKE" },
        { id: 4, name: "SHIRT", price: "1200", category: "FASHION", brand: "TOMMY HILFIGHER" },

    ]
    return (
        <div>
            {items.map((a) =>
                <li key={a.id}>{a.name} - {a.price} - {a.category} - {a.brand}</li>
            )}
        </div>
    )
}

export default ProductList