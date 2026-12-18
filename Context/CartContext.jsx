import { createContext, useContext } from 'react';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './AuthContext';

export const CartContext = createContext()

export const CartContextProvider = ({ children }) => {

    const [cart, setCart] = useState([])
    const [checkoutLoading, setCheckoutLoading] = useState(false)
    const { token, role } = useAuth()

    useEffect(() => {
        setCart([])
    }, [token])


    const addToCart = (game) => {

        if (!token || role !== "customer" || checkoutLoading) {
            return
        }

        const stock = game.GameStock

        if (!Number.isInteger(stock) || stock <= 0) {
            return
        }

        setCart((prevCart) => {

            const existingGame = prevCart.find(
                (g) => g.GameID === game.GameID
            )

            if (!existingGame) {
                const newGame = { ...game, quantity: 1 }
                return [...prevCart, newGame]
            }

            if (existingGame.quantity >= stock) {
                return prevCart
            }

            return prevCart.map((g) =>
                g.GameID === game.GameID
                    ? {
                        ...g,
                        GameStock: stock,
                        GamePrice: game.GamePrice,
                        quantity: g.quantity + 1
                    }
                    : g
            )
        })
    }

    const removeFromCart = (gameID) => {

        if (!token || role !== "customer" || checkoutLoading) {
            return
        }

        setCart((prevCart) => {
            return prevCart.filter((g) => g.GameID !== gameID)
        })

    }

    const updateQuantity = (gameID, quantity) => {

        if (!token || role !== "customer" || checkoutLoading) {
            return
        }

        if (Number.isInteger(quantity) && quantity > 0) {

            setCart((prevCart) => {

                return prevCart.map((g) => {

                    if (g.GameID !== gameID) {
                        return g
                    }

                    if (quantity <= g.quantity) {
                        return { ...g, quantity: quantity }
                    }

                    const stock = g.GameStock

                    if (!Number.isInteger(stock) || quantity > stock) {
                        return g
                    }

                    return { ...g, quantity: quantity }
                })
            })
        }
        else if (quantity === 0) {
            removeFromCart(gameID)
        }
    }

    const refreshCartStock = useCallback((games) => {
        if (!token || role !== "customer") {
            return
        }

        setCart((prevCart) => {
            return prevCart.map((g) => {
                const updatedGame = games.find(
                    (game) => game.GameID === g.GameID
                )
                return {
                    ...g,
                    GameStock: updatedGame?.GameStock ?? null,
                    GamePrice: updatedGame?.GamePrice ?? null
                }
            })
        })
    }, [token, role])

    const getTotalPrice = () => {

        return cart.reduce((total, g) => total + (g.quantity * g.GamePrice), 0)
    }

    const clearCart = () => {
        setCart([])
    }
    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, getTotalPrice, clearCart, refreshCartStock, checkoutLoading, setCheckoutLoading }}>
            {children}
        </CartContext.Provider>
    )
}

export const useCart = () => useContext(CartContext)