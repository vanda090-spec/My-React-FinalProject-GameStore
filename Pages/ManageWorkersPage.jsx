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


    const allWorkers = workers.map((w) => <div key={w.WorkerID}>
        <h1>Worker ID:{w.WorkerID}</h1>
        <h1>Name:{w.WorkerName}</h1>
        <h1>Role:{w.WorkerRole}</h1>
        <h1>Salary:{w.WorkerSalary}</h1>
        <h1>Email:{w.WorkerEmail}</h1>
        <Button onClick={() => setSelectedWorker(w)} disabled={deleteLoading}>Edit</Button>
        <Button onClick={() => setWorkerToDelete(w)} disabled={deleteLoading}>Delete </Button>
    </div>)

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
        <>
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
                <>
                    {deleteError && <h3>{deleteError}</h3>}

                    <h1>
                        Are you sure you want to delete {workerToDelete.WorkerName}?
                    </h1>

                    <Button
                        onClick={() => {
                            setWorkerToDelete(null)
                            setDeleteError("")
                        }}
                        disabled={deleteLoading}
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={() => handleDelete(workerToDelete.WorkerID)}
                        disabled={deleteLoading}
                    >
                        {deleteLoading ? "Deleting..." : "Confirm"}
                    </Button>
                </>
            )}

            {loading && <h1>Loading...</h1>}

            {error && <h1>{error}</h1>}

            {!loading && !error && (
                workers.length === 0
                    ? <h1>No workers found</h1>
                    : allWorkers
            )}
        </>
    )
}