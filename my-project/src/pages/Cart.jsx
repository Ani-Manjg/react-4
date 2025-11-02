import React from 'react'
import { useCart } from '../context/CartContext'

function Cart() {
    const {cart, removeFrontCart, clearCart} = useCart();

    const total=cart.reduce(
        (sum,item) => sum + item.price * item.quantity, 0);

    if(cart.length === 0) 
        return <h1>Your Cart is empty</h1>;
    
  return (
    <div>
        <h1>Your Cart</h1>
        <button onClick={clearCart}>clearCart</button>
        <div style={{display:'flex', flexDirection:'column', gap:'15px'}}>
           {cart.map((item) =>(
            <div key={item.id} style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "10px",
            }}>
              <div>
                  <img src={item.image} style={{
                    width: "50px",
                    height: "50px",
                    objectFit: "container",
                  }}/>
                  <div>
                  <h4>{item.title}</h4>
                  <p>QTY:{item.quantity}</p>
                  </div>
              </div>
              <div>
                <p>${(item.price * item.quantity).toFixed(2)}</p>
                <button onClick={() => removeFrontCart(item.id)}>remove</button>
              </div>
            </div>
           ))}
        </div>
        <h2 style={{marginTop: "30px"}}>Total:${total.toFixed(2)}</h2>
    </div>
  )
}

export default Cart