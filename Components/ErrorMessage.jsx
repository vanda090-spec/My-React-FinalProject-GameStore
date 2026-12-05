export default function ErrorMessage({ message }) {
    return (
        <div className="flex flex-col items-center justify-center
            min-h-[50vh] gap-4 px-4">

            <div className="bg-danger/10 border border-danger/30
                rounded-xl p-6 text-center max-w-md w-full">

                <h2 className="text-danger text-xl font-bold mb-2">
                    Something went wrong
                </h2>

                <p className="text-muted text-sm">
                    {message}
                </p>

            </div>
        </div>
    )
}