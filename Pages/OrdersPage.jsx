import { useOrders } from "../Hooks/useOrders";
    
export default function OrdersPage(){

    const {orders,loading,error}=useOrders()
    
    if(loading)
    {
        return <h1>Loading....</h1>
    }
    if(error)
    {
        return <h1>{error}</h1>
    }
    if(orders.length===0)
    {
        return <h1>No orders found</h1>
    }
    const allOrders=orders.map((o)=><div key={o.OrderID}>
        <h1>Name:{o.Game?.GameName?? "Unknown game"}</h1>
        <h1>Price:{o.Game?.GamePrice?? "Unavailable"}</h1>
        <h1>Quantity:{o.OrderCount?? "Unavailable"}</h1>
        <h1>Date:{o.OrderDate}</h1>
    </div>)
    return (
        <>
         {allOrders}
        </>
    )
}