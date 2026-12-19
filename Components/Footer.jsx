const currentYear = new Date().getFullYear()
export default function Footer() {
    return (
        <footer className="border-t border-border bg-surface mt-12 py-6">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-lg font-bold tracking-wider">
                    GAME<span className="text-primary">STORE</span>
                </h2>

                <p className="text-muted text-sm mt-2">
                    Your next adventure starts here.
                </p>

                <p className="text-muted text-xs mt-4">
                    © {currentYear} GameStore. GameStore.
                    All rights reserved.
                </p>
            </div>
        </footer>
    )
}