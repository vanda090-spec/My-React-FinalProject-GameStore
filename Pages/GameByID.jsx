import { useParams } from 'react-router-dom';
import { useGameById } from '../Hooks/useGameById';
import { useCart } from '../Context/CartContext';
import { useAuth } from '../Context/AuthContext';
import Button from "@mui/material/Button";

export default function GamesById() {
    const { id } = useParams();
    const { game, loading, error } = useGameById(id)
    const { cart, addToCart, removeFromCart, updateQuantity, getTotalPrice } = useCart()
    const { token, role } = useAuth()


    if (loading) {
        return <h1>Loading...</h1>
    }
    if (error) {
        return <h1>{error}</h1>
    }
    if (game === null) {
        return <h1>Game not found</h1>
    }
    const quantity = cart.find((c) => c.GameID === game.GameID)?.quantity ?? 0
    return (
        <>
            <div>
                <h1>Game Name:{game.GameName}</h1>
                <h1>Game Price:{game.GamePrice}$</h1>
                <h1>Game Category:{game.GameCategory}</h1>

                {token && role === "customer" && (
                    <>
                        <h1>Quantity:{quantity}</h1>
                        <h1>Total cart price: {getTotalPrice().toFixed(2)}$</h1>

                        <Button onClick={() => addToCart(game)}> Add to Cart +   </Button>

                        <Button disabled={quantity === 0} onClick={() => updateQuantity(game.GameID, quantity - 1)}> - </Button>

                        <Button disabled={quantity === 0} onClick={() => removeFromCart(game.GameID)}>Remove from cart </Button>
                    </>
                )}

                {token && (role === "admin" || role === "employee") && (

                    <h3>Only customers can add games to their cart</h3>)}
                    
                {(!token || !role) && (
                    <h3>Please log in to add games to your cart</h3>
                )}
            </div>
        </>
    )
}

