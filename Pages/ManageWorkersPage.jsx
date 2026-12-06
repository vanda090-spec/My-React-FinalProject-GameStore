import { useWorkers } from "../Hooks/useWorkers";
import AddWorkerForm from "../Components/AddWorkerForm";
import { useState } from "react";
import Button from "@mui/material/Button";
import { useAxios } from "../Services/GameStore";
import EditWorkerForm from "../Components/EditWorkerForm";

export default function ManageWorkersPage() {

    const { workers, loading, error, refreshWorkers } = useWorkers()
    const [workerToDelete, setWorkerToDelete] = useState(null)
    const [deleteLoading, setDeleteLoading] = useState(false)
    const [deleteError, setDeleteError] = useState("")
    const [selectedWorker, setSelectedWorker] = useState(null)
    const api = useAxios()


    const allWorkers = workers.map((w) => (

        <tr key={w.WorkerID} className="border-b border-border">
            <td className="px-6 py-4 font-semibold">
                #{w.WorkerID}
            </td>

            <td className="px-6 py-4 font-medium">
                {w.WorkerName}
            </td>

            <td className="px-6 py-4">
                <span className="bg-secondary/10 text-secondary
                px-3 py-1 rounded-full text-xs">
                    {w.WorkerRole}
                </span>
            </td>

            <td className="px-6 py-4 text-primary font-semibold">
                {w.WorkerSalary.toLocaleString()}
            </td>

            <td className="px-6 py-4">
                {w.WorkerEmail}
            </td>

            <td className="px-6 py-4">
                <div className="flex gap-2">

                    <Button
                        variant="outlined"
                        onClick={() => setSelectedWorker(w)}
                        disabled={deleteLoading}
                        sx={{
                            color: "#8b5cf6",
                            borderColor: "#8b5cf6",
                            textTransform: "none",
                            borderRadius: "8px",
                            "&:hover": {
                                borderColor: "#8b5cf6",
                                backgroundColor: "rgba(139, 92, 246, 0.1)"
                            }
                        }}
                    >
                        Edit
                    </Button>

                    <Button
                        variant="outlined"
                        onClick={() => setWorkerToDelete(w)}
                        disabled={deleteLoading}
                        sx={{
                            color: "#ef4444",
                            borderColor: "#ef4444",
                            textTransform: "none",
                            borderRadius: "8px",
                            "&:hover": {
                                borderColor: "#ef4444",
                                backgroundColor: "rgba(239, 68, 68, 0.1)"
                            }
                        }}
                    >
                        Delete
                    </Button>

                </div>
            </td>
        </tr>
    ))

    const handleDelete = (workerID) => {
        setDeleteLoading(true)
        setDeleteError("")
        api.delete(`/main/workers/${workerID}`)
            .then(() => {
                if (selectedWorker?.WorkerID === workerID) {
                    setSelectedWorker(null)
                }

                setWorkerToDelete(null)
                refreshWorkers()
            })
            .catch((error) => {
                setDeleteError(
                    error.response?.data?.message ||
                    error.response?.data ||
                    error.message
                )
            })
            .finally(() => {
                setDeleteLoading(false)
            })
    }

    return (

        <div className="max-w-6xl mx-auto px-4 py-10">

            <div className="mb-8">
                <p className="text-secondary text-sm font-semibold
                     tracking-widest uppercase mb-3">
                    Admin Portal
                </p>

                <h1 className="text-4xl font-bold mb-2">
                    Manage <span className="text-primary">Workers</span>
                </h1>

                <p className="text-muted">
                    Add, edit and manage your staff members.
                </p>
            </div>

            {!loading && !error && (
                <div className="bg-surface border border-border rounded-xl p-6 mb-8 max-w-xs">
                    <p className="text-muted text-sm mb-2">
                        Total Workers
                    </p>

                    <h2 className="text-3xl font-bold text-primary">
                        {workers.length}
                    </h2>
                </div>
            )}

            <AddWorkerForm onWorkerAdded={refreshWorkers} />

            {selectedWorker !== null && (
                <EditWorkerForm
                    key={selectedWorker.WorkerID}
                    selectedWorker={selectedWorker}
                    onWorkerUpdated={refreshWorkers}
                    onCancel={() => setSelectedWorker(null)}
                />
            )}

            {workerToDelete !== null && (
                <div className="fixed inset-0 z-50 flex items-center
                justify-center bg-black/70 backdrop-blur-sm px-4">

                    <div className="bg-surface border border-border
                                     rounded-xl p-6 w-full max-w-md">

                        {deleteError && (
                            <div className="bg-red-500/10 border border-red-500/30
                                            text-red-400 rounded-lg p-3 mb-4 text-sm">
                                {deleteError}
                            </div>
                        )}

                        <h2 className="text-xl font-bold mb-4">
                            Delete Worker
                        </h2>

                        <p className="text-muted text-sm mb-2">
                            Are you sure you want to delete{" "}
                            <span className="font-semibold text-white">
                                {workerToDelete.WorkerName}
                            </span>?
                        </p>

                        <p className="text-red-400 text-sm mb-6">
                            This action cannot be undone.
                        </p>

                        <div className="flex justify-end gap-3">

                            <Button
                                onClick={() => handleDelete(workerToDelete.WorkerID)}
                                disabled={deleteLoading}
                                className="!bg-red-500 hover:!bg-red-600
                                           !text-white !normal-case !font-semibold
                                            !rounded-lg !px-6 !py-3
                                            disabled:!opacity-50"
                            >
                                {deleteLoading ? "Deleting..." : "Delete Worker"}
                            </Button>

                            <Button
                                onClick={() => {
                                    setWorkerToDelete(null)
                                    setDeleteError("")
                                }}
                                disabled={deleteLoading}
                                className="!border !border-muted/50
                                             !text-muted hover:!bg-white/5
                                            !normal-case !font-semibold
                                              !rounded-lg !px-6 !py-3
                                           disabled:!opacity-50"
                            >
                                Cancel
                            </Button>

                        </div>

                    </div>
                </div>
            )}

            {loading && (
                <div className="bg-surface border border-border
                    rounded-xl p-10 mt-8 text-center">

                    <h2 className="text-primary font-semibold mb-2">
                        Loading workers...
                    </h2>

                    <p className="text-muted text-sm">
                        Please wait while we load your staff members.
                    </p>

                </div>
            )}

            {error && (
                <div className="bg-red-500/10 border border-red-500/30
                    rounded-xl p-10 mt-8 text-center">

                    <h2 className="text-red-400 font-semibold mb-2">
                        Failed to load workers
                    </h2>

                    <p className="text-red-400 text-sm">
                        {error}
                    </p>

                </div>
            )}

            {!loading && !error && (

                workers.length === 0 ? (

                    <div className="bg-surface border border-border
                                     rounded-xl p-10 mt-8 text-center">

                        <h3 className="font-semibold mb-2">
                            No workers found
                        </h3>

                        <p className="text-muted text-sm">
                            Add your first worker to get started.
                        </p>

                    </div>
                ) : (
                    <div className="overflow-x-auto bg-surface
                         border border-border rounded-xl mt-8">

                        <table className="w-full text-left text-sm min-w-[900px]">
                            <thead className="bg-background text-muted">
                                <tr className="border-b border-border">
                                    <th className="px-6 py-4 font-medium">Worker ID</th>
                                    <th className="px-6 py-4 font-medium">Name</th>
                                    <th className="px-6 py-4 font-medium">Role</th>
                                    <th className="px-6 py-4 font-medium">Salary</th>
                                    <th className="px-6 py-4 font-medium">Email</th>
                                    <th className="px-6 py-4 font-medium">Actions</th>
                                </tr>
                            </thead>

                            <tbody>
                                {allWorkers}
                            </tbody>
                        </table>
                    </div>
                )
            )}

        </div>
    )
}