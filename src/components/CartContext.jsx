import { createContext, useState } from "react";


export const MyCartContext = createContext();

export function CartProvider({ children }) {
        const [cartItems, setCartItem] = useState([]);
        const addToCart = (item, quantity) => {
        const itemExists = cartItems.findIndex(cartItem => cartItem.id === item.id);

        if (itemExists !== -1) {
            const updatedCart = [...cartItems];
            updatedCart[itemExists].quantity += quantity;
            setCartItem(updatedCart);

        } else {
            setCartItem([...cartItems, { ...item, quantity }]);
        }
    }

    const getTotalQuantity = () => {
        return cartItems.reduce((sum, item) => sum + item.quantity, 0);
    }
    const totalPrice = () => {
        return cartItems.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    }


    const deleteItem = (id) =>{
        let newData = cartItems.filter(item => item.id !== id);
        console.log(newData)
        setCartItem(newData)
    }

    return (
        <MyCartContext.Provider value={{ addToCart, cartItems, getTotalQuantity, totalPrice,deleteItem }} >
            {children}
        </MyCartContext.Provider>
    )
}