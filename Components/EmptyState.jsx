export default function EmptyState({ title, message }) {
    return (
        <div className="bg-surface border border-border
            rounded-xl p-10 text-center">

            <h2 className="text-xl font-bold mb-2">
                {title}
            </h2>

            <p className="text-muted text-sm">
                {message}
            </p>

        </div>
    )
}