export default function LoadingSpinner({ message = "Loading..." }) {
    return (
        <div className="flex flex-col items-center justify-center
            min-h-[50vh] gap-4">

            <div className="w-10 h-10 border-4 border-border
                border-t-primary rounded-full animate-spin">
            </div>

            <p className="text-muted">
                {message}
            </p>

        </div>
    )
}