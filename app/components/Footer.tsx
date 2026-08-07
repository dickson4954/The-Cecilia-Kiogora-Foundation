export default function Footer(){

    return(
        <div className="bg-white border-t border-gray-200">
            <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-6 sm:gap-8">
                    <section className="flex flex-col space-y-2 sm:space-y-3">
                        <div className="text-lg sm:text-xl font-bold mb-2">
                            Navigation
                        </div>
                        <a href="/" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors">Home</a>
                        <a href="/about" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors">About</a>
                        <a href="/contact" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors">Contact Us</a>
                    </section>

                    <section className="flex flex-col space-y-2 sm:space-y-3">
                        <div className="text-lg sm:text-xl font-bold mb-2">
                            Legal
                        </div>
                        <a href="/legal" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors">Legal</a>
                        <a href="/privacy" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors">Privacy Policy</a>
                        <a href="/terms" className="text-sm sm:text-base text-gray-700 hover:text-gray-900 transition-colors">Terms of Service</a>
                    </section>
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200 text-center text-sm text-gray-600">
                    © 2024 The Cecilia Kiogora Foundation. All rights reserved.
                </div>
            </main>
        </div>

    )
}