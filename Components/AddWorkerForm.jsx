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

        <form
            onSubmit={handleAdd}
            className="bg-surface border border-border rounded-xl p-6 mb-8"
        >
            <div className="mb-6">
                <h2 className="text-xl font-bold mb-2">
                    Add New Worker
                </h2>

                <p className="text-muted text-sm">
                    Add a new worker to your team.
                </p>
            </div>

            {error && (
                <div className="bg-red-500/10 border border-red-500/30
                                text-red-400 rounded-lg px-4 py-3 text-sm mb-6">
                    {error}
                </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">

                <div>
                    <label htmlFor="WorkerName" className="block text-sm mb-2">
                        Worker Name:
                    </label>
                    <input
                        id="WorkerName"
                        type="text"
                        name="WorkerName"
                        value={workers.WorkerName}
                        placeholder="Enter name"
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                                  rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                                  
                    />
                </div>

                <div>
                    <label htmlFor="WorkerEmail" className="block text-sm mb-2">
                        Worker Email:
                    </label>
                    <input
                        id="WorkerEmail"
                        type="email"
                        name="WorkerEmail"
                        value={workers.WorkerEmail}
                        placeholder="Enter email"
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                                 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                                 
                    />
                </div>

                <div>
                    <label htmlFor="WorkerPassword" className="block text-sm mb-2">
                        Password:
                    </label>
                    <input
                        id="WorkerPassword"
                        type="password"
                        name="WorkerPassword"
                        value={workers.WorkerPassword}
                        placeholder="Enter password"
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                                 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                                
                    />
                </div>

                <div>
                    <label htmlFor="WorkerSalary" className="block text-sm mb-2">
                        Worker Salary:
                    </label>
                    <input
                        id="WorkerSalary"
                        type="number"
                        name="WorkerSalary"
                        value={workers.WorkerSalary}
                        step="0.01"
                        placeholder="Enter salary"
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                                 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                                 
                    />
                </div>

                <div>
                    <label htmlFor="WorkerRole" className="block text-sm mb-2">
                        Worker Role:
                    </label>
                    <select
                        id="WorkerRole"
                        name="WorkerRole"
                        value={workers.WorkerRole}
                        onChange={handleChange}
                        className="w-full bg-background border border-border
                                 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary"
                                 
                    >
                        <option value="">Select role</option>
                        <option value="Employee">Employee</option>
                        <option value="Store manager">Store manager</option>
                    </select>
                </div>

            </div>

            <div className="flex justify-end">
                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    sx={{
                        backgroundColor: "#8b5cf6",
                        color: "#ffffff",
                        textTransform: "none",
                        fontWeight: 600,
                        borderRadius: "8px",
                        padding: "10px 20px",
                        "&:hover": {
                            backgroundColor: "#7c3aed"
                        },
                        "&.Mui-disabled": {
                            backgroundColor: "rgba(139, 92, 246, 0.5)",
                            color: "rgba(255, 255, 255, 0.5)"
                        }
                    }}
                >
                    {loading ? "Adding worker..." : "Add Worker"}
                </Button>
            </div>

        </form>
    )

}