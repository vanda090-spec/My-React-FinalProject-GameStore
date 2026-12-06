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

        <form
            onSubmit={handleUpdate}
            className="bg-surface border border-primary/30
            rounded-xl p-6 mt-8"
        >
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-xl font-bold mb-2">
                        Edit Worker
                    </h2>

                    <p className="text-muted text-sm">
                        Update the selected worker details.
                    </p>
                </div>

                <span className="text-primary text-sm font-semibold">
                    #{worker.WorkerID}
                </span>

            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30
                    text-red-400 rounded-lg p-3 mb-6 text-sm">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Worker Name:
                    </label>

                    <input
                        type="text"
                        name="WorkerName"
                        value={worker.WorkerName}
                        placeholder="Enter name"
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                   rounded-lg px-4 py-3 text-sm
                   focus:outline-none focus:border-primary"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Worker Salary:
                    </label>

                    <input
                        type="number"
                        name="WorkerSalary"
                        value={worker.WorkerSalary}
                        step="0.01"
                        placeholder="Enter salary"
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                   rounded-lg px-4 py-3 text-sm
                   focus:outline-none focus:border-primary"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2">
                        Worker Role:
                    </label>

                    <select
                        name="WorkerRole"
                        value={worker.WorkerRole}
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                   rounded-lg px-4 py-3 text-sm
                   focus:outline-none focus:border-primary"
                    >
                        <option value="Employee">Employee</option>
                        <option value="Store manager">Store manager</option>
                    </select>
                </div>

            </div>

            <div className="flex justify-end gap-3 mt-6">

                <Button
                    type="submit"
                    disabled={loading}
                    className="!bg-primary !text-white !rounded-lg
                   !px-6 !py-3 !normal-case !font-semibold
                   hover:!opacity-90 disabled:!opacity-50"
                >
                    {loading ? "Updating worker..." : "Save Changes"}
                </Button>

                <Button
                    type="button"
                    disabled={loading}
                    onClick={onCancel}
                    className="!border !border-muted !text-white
                   !rounded-lg !px-6 !py-3 !normal-case
                   hover:!bg-background disabled:!opacity-50"
                >
                    Cancel
                </Button>

            </div>

        </form>
    )
}