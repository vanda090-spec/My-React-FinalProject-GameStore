export default function StatCard({ title, value, description }) {

    return (
        <div className="bg-surface border border-border rounded-2xl p-6">

            <p className="text-muted text-sm font-medium">
                {title}
            </p>

            <h2 className="text-primary text-3xl font-bold mt-3">
                {value}
            </h2>

            <p className="text-muted text-xs mt-2">
                {description}
            </p>

        </div>
    )
}