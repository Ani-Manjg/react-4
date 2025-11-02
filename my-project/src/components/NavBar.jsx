import React from 'react'
import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function NavBar() {
  const {cart} = useCart();
  
  const active = ({ isActive}) => ({
    color: isActive ? "tomato" : "black",
    textDecoration: isActive ? "underline" : "none",
  });

  return (
    <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        padding: '20px',
        alignItems: 'center'
    }}>
        <div style={{display:'flex',gap:'15px'}}>
            <NavLink to='/' style={active}>
                Home
            </NavLink>
            <NavLink to='/products' style={active}>
                Products
            </NavLink>
            <NavLink to='/cart' style={active}>
                Cart ({cart.length})
            </NavLink>
        </div>
    </nav>
  )
}

export default NavBar