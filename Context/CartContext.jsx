import { createContext, useContext } from 'react';
import { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

export const CartContext = createContext()

export const CartContextProvider = ({ children }) => {

    const [cart, setCart] = useState([])
    const { token } = useAuth()

    useEffect(() => {
        if (!token) {
            setCart([])
        }
    }, [token])



    const addToCart = (game) => {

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

        setCart((prevCart) => {
            return prevCart.filter((g) => g.GameID !== gameID)
        })

    }

    const updateQuantity = (gameID, quantity) => {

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