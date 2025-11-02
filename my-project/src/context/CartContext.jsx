import { Children, createContext, useContext, useState } from "react";

const cartContext = createContext(

);

export const CartProvider = ({ children}) => {
    const [cart, setCart] = useState([]);
    const addToCart=(product)=>{
        const exists=cart.find((item)=> item.id === product.id);
        if(exists) {
            setCart(
                cart.map((item) => item.id === product.id?{...item, quantity:item.quantity +1}
                     :item )
            );
        }else {setCart([...cart, {...product,quantity: 1}])}
    };


    const removeFrontCart= (id) => {
        setCart(cart.filter((item) => item.id !== id));
    };

    const clearCart =()=>setCart([])

    return (
        <cartContext.Provider value={{cart, addToCart, removeFrontCart, clearCart}}>
            {children}
        </cartContext.Provider>
    )
};

export const useCart = () => useContext(cartContext);
