import { useAxios } from "../Services/GameStore";
import { useState,useEffect } from "react";

export function useOrders(){

    const api=useAxios()
    const [orders,setOrders]=useState([])
    const [loading,setLoading]=useState(true)
    const [error,setError]=useState("")

    useEffect(()=>{
        api.get("/main/orders/me")
        .then((response)=>{
            setOrders(response?.data?.orders?? [])
        })
        .catch((error)=>{
            setError(error.response?.data?.message || error.message)
        })
        .finally(()=>{
            setLoading(false)
        })
    },[api])
    return {orders,loading,error}
}