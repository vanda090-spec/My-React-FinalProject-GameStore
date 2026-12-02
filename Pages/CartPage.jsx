import { useCart } from "../Context/CartContext";
import { Button } from '@mui/material';
import { useAxios } from "../Services/GameStore";
import { useState } from "react";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()
    const api = useAxios()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [success, setSuccess] = useState("")

    const handleCheckout = () => {
        setLoading(true)
        setError("")
        setSuccess("")
        const items = cart.map((g) => ({
            GameID: g.GameID,
            OrderCount: g.quantity
        }))

        api.post('/main/orders/checkout', { items })
            .then((response) => {
                setSuccess(response?.data?.message)
                clearCart()
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.message)
            })
            .finally(() => setLoading(false))
    }


    if (cart.length === 0) {
        return (
            <>
                {success && <h1>{success}</h1>}
                <h1>Your cart is Empty</h1>
            </>
        )
    }
    return (
        <>
            {error && <h1>{error}</h1>}

            {cart.map((g) => {
                return <div key={g.GameID}>
                    <h1>Name:{g.GameName}</h1>
                    <h1> Price:{g.GamePrice}$</h1>
                    <h1>Item Total: {(g.GamePrice * g.quantity).toFixed(2)}$</h1>
                    <div>
                        Quantity:{g.quantity}
                        <Button disabled={loading} onClick={() => updateQuantity(g.GameID, g.quantity + 1)}>+</Button>
                        <Button disabled={loading} onClick={() => updateQuantity(g.GameID, g.quantity - 1)}>-</Button>
                    </div>
                    <div>
                        <Button disabled={loading} onClick={() => removeFromCart(g.GameID)}>Remove</Button>
                    </div>
                </div>

            })}
            <h1>Total cart price: {getTotalPrice().toFixed(2)}$</h1>
            <Button disabled={loading} onClick={() => clearCart()}>Clear Cart</Button>
            <Button disabled={loading} onClick={handleCheckout}> {loading ? "Processing..." : "Checkout"}</Button>

        </>
    )
}