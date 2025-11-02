import React from 'react'
import { useCart } from '../context/CartContext'

function ProductCard({product}) {
    const { addToCart } = useCart();
  return (
    <div style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "10px"
    }}>  
    <img src={product.image} alt={product.title} style={{width:"100px", height: "100px", objectFit: "contain"}} />
    <h4>{product.title}</h4>
    <p>{product.price}</p>
    <button
    onClick={()=> addToCart(product)} style={{
        padding: '8px 12px', border: 'none', backgroundColor:"tomato",
    }}>
        add to Cart</button>
    </div>
  )
}

export default ProductCard