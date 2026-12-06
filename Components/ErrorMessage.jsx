export default function ErrorMessage({
    message,
    title = "Something went wrong",
    compact = false
}) {

    return (

        <div className={`flex flex-col items-center justify-center
                gap-4 ${compact ? "py-4" : "min-h-[50vh] px-4"}`}>

            <div className={`bg-danger/10 border border-danger/30
                 rounded-xl text-center w-full
                    ${compact ? "p-10" : "p-6 max-w-md"}`}>

                <h2 className="text-danger text-xl font-bold mb-2">
                    {title}
                </h2>
                
                <p className="text-muted text-sm">
                    {message}
                </p>

            </div>
        </div>
    )
}