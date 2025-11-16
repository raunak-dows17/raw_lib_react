// components/Footer.tsx
export default function Footer() {
    return (
        <footer className="border-t border-gray-200/50 dark:border-gray-700/50 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
                <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0">
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                        <strong>Bony Star Resident Portal</strong> • Demo Version
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-500">
                        Built by Raunak (Flat 702)
                    </div>
                </div>
            </div>
        </footer>
    );
}
