import { useState } from "react";
import { useAxios } from "../Services/GameStore";
import Button from "@mui/material/Button";

export default function EditWorkerForm({ selectedWorker, onWorkerUpdated, onCancel }) {

    const [worker, setWorker] = useState(selectedWorker)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const api = useAxios()

    const handleChange = (e) => {
        setWorker({
            ...worker,
            [e.target.name]: e.target.value
        })
    }

    const handleUpdate = (e) => {
        e.preventDefault()
        setError("")

        if (worker.WorkerName.trim() === "" || Number(worker.WorkerSalary) < 0 || !["Employee", "Store manager"].includes(worker.WorkerRole) || worker.WorkerSalary === "" || !Number.isFinite(Number(worker.WorkerSalary))) {
            setError("Valid fields are required")
            return
        }

        setLoading(true)
        api.put(`/main/workers/${worker.WorkerID}`, {
            WorkerName: worker.WorkerName,
            WorkerSalary: Number(worker.WorkerSalary),
            WorkerRole: worker.WorkerRole
        })
            .then(() => {
                onWorkerUpdated()
                onCancel()
            })
            .catch((error) => {
                setError(error.response?.data?.message || error.response?.data || error.message)
            })
            .finally(() => {
                setLoading(false)
            })

    }

    return (
        <>
            <form onSubmit={handleUpdate}>
                {error}
                <h1>Name:<input type="text" name="WorkerName" value={worker.WorkerName} placeholder="enter name" onChange={handleChange}></input></h1>
                <h1>Salary:<input type="number" name="WorkerSalary" value={worker.WorkerSalary} step="0.01" placeholder="enter salary" onChange={handleChange}></input></h1>
                <h1>
                    Worker Role:
                    <select
                        name="WorkerRole"
                        value={worker.WorkerRole}
                        onChange={handleChange}
                    >
                        <option value="Employee">Employee</option>
                        <option value="Store manager">Store manager</option>
                    </select>
                </h1>
                <Button type="submit" disabled={loading}>{loading ? "Updating..." : "Update"}</Button>
                <Button type="button" disabled={loading} onClick={onCancel}>Cancel</Button>
            </form>
        </>
    )
}