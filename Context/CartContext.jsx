import { createContext, useContext } from 'react';
import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export const CartContext = createContext()

export const CartContextProvider = ({ children }) => {

    const [cart, setCart] = useState([])
    const { token, role } = useAuth()

    useEffect(() => {
        setCart([])
    }, [token])



    const addToCart = (game) => {

        if (!token || role != "customer") {
            return
        }

        setCart((prevCart) => {

            const existingGame = prevCart.some((g) => g.GameID === game.GameID)
            if (!existingGame) {
                const newGame = { ...game, quantity: 1 }
                return [...prevCart, newGame]
            }
            else {
                return prevCart.map((g) => g.GameID === game.GameID ? { ...g, quantity: g.quantity + 1 } : g)
            }
        })
    }

    const removeFromCart = (gameID) => {

        if (!token || role !== "customer") {
            return
        }

        setCart((prevCart) => {
            return prevCart.filter((g) => g.GameID !== gameID)
        })

    }

    const updateQuantity = (gameID, quantity) => {

        if (!token || role !== "customer") {
            return
        }

        if (Number.isInteger(quantity) && quantity > 0) {
            setCart((prevCart) => {
                return prevCart.map((g) => g.GameID === gameID ? { ...g, quantity: quantity } : g)
            })
        }
        else if (quantity === 0) {
            removeFromCart(gameID)
        }

    }

    const getTotalPrice = () => {

        return cart.reduce((total, g) => total + (g.quantity * g.GamePrice), 0)
    }

    const clearCart = () => {
        setCart([])
    }
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, getTotalPrice, clearCart }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)