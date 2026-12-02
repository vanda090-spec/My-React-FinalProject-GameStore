import { useCart } from "../Context/CartContext";
import { Button } from '@mui/material';

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useCart()

    if (cart.length === 0) {
        return <h1>Your cart is Empty</h1>
    }
    return (
        <>
            {cart.map((g) => {
                return <div key={g.GameID}>
                    <h1>Name:{g.GameName}</h1>
                    <h1> Price:{g.GamePrice}$</h1>
                    <h1>Subtotal: {(g.GamePrice * g.quantity).toFixed(2)}$</h1>
                    <div>
                        Quantity:{g.quantity}
                        <Button onClick={() => updateQuantity(g.GameID, g.quantity + 1)}>+</Button>
                        <Button onClick={() => updateQuantity(g.GameID, g.quantity - 1)}>-</Button>
                    </div>
                    <div>
                        <Button onClick={() => removeFromCart(g.GameID)}>Remove</Button>
                    </div>
                </div>

            })}
            <h1>Total cart price: {getTotalPrice().toFixed(2)}$</h1>
            <Button onClick={() => clearCart()}>Clear Cart</Button>

        </>
    )
}