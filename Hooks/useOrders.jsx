import { useAxios } from "../Services/GameStore";
import { useState,useEffect } from "react";

export function useOrders(){

    const api=useAxios()
    const [orders,setOrders]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState("")
    
useEffect(() => {
    let active = true
    setLoading(true)
    setError("")

    api.get("/main/orders/me")
        .then((response) => {
            if (!active) return
            setOrders(response?.data?.orders ?? [])
        })
        .catch((error) => {
            if (!active) return
            setError(error.response?.data?.message || error.message)
        })
        .finally(() => {
            if (active) {
                setLoading(false)
            }
        })

    return () => {
        active = false
    }
}, [api])

    return {orders,loading,error}
}