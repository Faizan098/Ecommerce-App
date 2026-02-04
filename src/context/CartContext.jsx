
import { createContext, useContext, useMemo, useState } from "react";
import { ToastContainer, toast, Bounce } from 'react-toastify';
import { initialProducts } from "../data/product";

const CartContext = createContext();



export const CartProvider = (props) => {
    const [cart, setcart] = useState([])
    const products = initialProducts;

    // Add To Cart
    const addTocart = (product) => {
        toast.success('🦄 Item Added IN Cart!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setcart((prevCart) => {
            const existingItem = prevCart.find((item) => item.id === product.id);

            if (existingItem) {
                return prevCart.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
            } else {
                return [...prevCart, { ...product, quantity: 1 }]
            }

        })
    }

    // Remove Item
    const removeCart = (productId, removeFalse = false) => {
        toast.success('🦄 Item Removed from Cart!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setcart((prevCart) => {
            console.log(prevCart, "prevcart1")
            const existingItem = prevCart.find((item) => item.id === productId);

            if (!existingItem) return prevCart;
            console.log(existingItem, "existingItem")
            if (removeFalse || existingItem.quantity === 1) {
                return prevCart.filter((item) => item.id !== productId);
            } else {
                return prevCart.map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
            }

        });
    }


    // Clear Cart

    const clearCart = () => setcart([])


    // Cart Count
    const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])


    // Cart Total
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])




    // console.log(cartTotal, "mycart")
    return (
        <CartContext.Provider value={{ products, cart, addTocart, removeCart, clearCart, cartCount, cartTotal }}>{props.children}</CartContext.Provider>
    )
}


export const useCart = () => useContext(CartContext)

