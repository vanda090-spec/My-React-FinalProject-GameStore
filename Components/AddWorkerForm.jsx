import { useState } from "react";
import { useAxios } from "../Services/GameStore";
import Button from "@mui/material/Button";

export default function AddWorkerForm({ onWorkerAdded }) {

    const [workers, setWorkers] = useState({
        WorkerName: "",
        WorkerEmail: "",
        WorkerPassword: "",
        WorkerSalary: "",
        WorkerRole: ""
    })
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const api = useAxios()

    const handleChange = (e) => {
        setWorkers({
            ...workers,
            [e.target.name]: e.target.value
        })
    }
    const handleAdd = (e) => {
        e.preventDefault()
        setError("")
        if (workers.WorkerName.trim() === ""
            || workers.WorkerEmail.trim() === ""
            || workers.WorkerPassword.length < 6 || workers.WorkerSalary === ""
            || !Number.isFinite(Number(workers.WorkerSalary))
            ||
            Number(workers.WorkerSalary) < 0
            ||
            !["Employee", "Store manager"].includes(workers.WorkerRole)
        ) {
            setError("Valid fields are required")
            return
        }
        setLoading(true)
        api.post("/main/workers", {
            ...workers,
            WorkerSalary: Number(workers.WorkerSalary)
        })
            .then(() => {
                setWorkers({
                    WorkerName: "",
                    WorkerEmail: "",
                    WorkerPassword: "",
                    WorkerSalary: "",
                    WorkerRole: ""
                })
                onWorkerAdded()
            })
            .catch((error) => {
                setError(error.response?.data?.message ||
                    error.response?.data ||
                    error.message)
            })
            .finally(() => {
                setLoading(false)
            })

    }
    
    return (
        <>
            <form onSubmit={handleAdd}>
                {error}
                <h1>Name:<input type="text" name="WorkerName" value={workers.WorkerName} placeholder="enter name" onChange={handleChange}></input></h1>
                <h1>Email:<input type="email" name="WorkerEmail" value={workers.WorkerEmail} placeholder="enter email" onChange={handleChange}></input></h1>
                <h1>Password:<input type="password" name="WorkerPassword" value={workers.WorkerPassword} placeholder="enter password" onChange={handleChange}></input></h1>
                <h1>Salary:<input type="number" name="WorkerSalary" value={workers.WorkerSalary} step="0.01" placeholder="enter salary" onChange={handleChange}></input></h1>
                <h1>
                    Worker Role:
                    <select
                        name="WorkerRole"
                        value={workers.WorkerRole}
                        onChange={handleChange}
                    >
                        <option value="">Select role</option>
                        <option value="Employee">Employee</option>
                        <option value="Store manager">Store manager</option>
                    </select>
                </h1>
                <Button disabled={loading} type="submit">{loading ? "Adding..." : "Add"}</Button>
            </form>
        </>
    )

}