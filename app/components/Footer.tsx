export default function Footer(){

    return(
        <div className="bg-white border-t border-gray-200">
            <main className="container mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 md:py-12">
                <div className="flex flex-col sm:flex-row justify-between items-center sm:items-start gap-4 sm:gap-6 md:gap-8">
                    <section className="flex flex-col space-y-1.5 sm:space-y-2 md:space-y-3 w-full sm:w-auto">
                        <div className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">
                            Navigation
                        </div>
                        <a href="/" className="text-xs sm:text-sm md:text-base text-gray-800 hover:text-gray-900 transition-colors">Home</a>
                        <a href="/about" className="text-xs sm:text-sm md:text-base text-gray-800 hover:text-gray-900 transition-colors">About</a>
                        <a href="/contact" className="text-xs sm:text-sm md:text-base text-gray-800 hover:text-gray-900 transition-colors">Contact Us</a>
                    </section>

                    <section className="flex flex-col space-y-1.5 sm:space-y-2 md:space-y-3 w-full sm:w-auto">
                        <div className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">
                            Legal
                        </div>
                        <a href="/legal" className="text-xs sm:text-sm md:text-base text-gray-800 hover:text-gray-900 transition-colors">Legal</a>
                        <a href="/privacy" className="text-xs sm:text-sm md:text-base text-gray-800 hover:text-gray-900 transition-colors">Privacy Policy</a>
                        <a href="/terms" className="text-xs sm:text-sm md:text-base text-gray-800 hover:text-gray-900 transition-colors">Terms of Service</a>
                    </section>
                </div>
                <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-gray-200 text-center text-xs sm:text-sm text-gray-600">
                    © 2024 The Cecilia Kiogora Foundation. All rights reserved.
                </div>
            </main>
        </div>

    )
}