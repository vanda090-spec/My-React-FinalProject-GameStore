export default function LoadingSpinner({
    message = "Loading...",
    compact = false
}) {

    return (

        <div className={`flex flex-col items-center justify-center
             gap-4 ${compact ? "py-10" : "min-h-[50vh]"}`}>

            <div className="w-10 h-10 border-4 border-border
                border-t-primary rounded-full animate-spin">
            </div>

            <p className="text-muted">
                {message}
            </p>

        </div>
    )
}