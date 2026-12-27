import Modal from "react-modal";

Modal.setAppElement("#root")

export default function CartModal({isOpen,message,onClose}) {

    return (
        <Modal
            isOpen={isOpen}
            onRequestClose={onClose}
            contentLabel="Checkout failed"
            overlayClassName="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-[100] p-4"
            className="bg-surface border border-border rounded-2xl p-6 w-full max-w-md"
        >
            <h2 className="text-danger text-xl font-bold mb-4">
                Checkout failed
            </h2>
            <p className="text-muted mb-6">
                {message}
            </p>
            <button
                onClick={onClose}
                className="bg-primary text-white rounded-lg px-6 py-2 w-full"
            >
                Close
            </button>
        </Modal>
    )
}