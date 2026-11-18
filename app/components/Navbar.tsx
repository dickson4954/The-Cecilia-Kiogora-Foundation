'use client';

import Image from 'next/image';
import Link from 'next/link';

interface NavbarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export default function Navbar({ isOpen, setIsOpen }: NavbarProps){

    return(
    <header className="fixed top-0 left-0 right-0 flex items-center justify-between px-2 sm:px-4 md:px-6 py-2 sm:py-3 md:py-4 z-[150] bg-transparent">
      
        {!isOpen && (
            <div className="flex items-center">
                <Link href="/">
                    <Image
                        src="/mainlogo.webp"
                        alt="The Cecilia Kiogora Foundation Logo"
                        width={80}
                        height={80}
                        className="w-[80px] h-[80px] object-contain"
                    />
                </Link>
            </div>
        )}

       
        {!isOpen && (
            <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-md">
                <Link href="/" className="text-sm lg:text-base font-medium text-black hover:opacity-70 transition-opacity px-2">Home</Link>
                <Link href="/aboutus" className="text-sm lg:text-base font-medium text-black hover:opacity-70 transition-opacity px-2">About us</Link>
                <Link href="/biography" className="text-sm lg:text-base font-medium text-black hover:opacity-70 transition-opacity px-2">Biography</Link>
                <Link href="/contact" className="text-sm lg:text-base font-medium text-black hover:opacity-70 transition-opacity px-2">Contact</Link>
                <Link href="/whatwedo" className="text-sm lg:text-base font-medium text-black hover:opacity-70 transition-opacity px-2">What we do</Link>
            </nav>
        )}

        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            {!isOpen && (
                <Link 
                    href="/donate"
                    className="bg-black text-white px-4 py-2 sm:px-6 sm:py-2 md:px-8 md:py-3 rounded-full text-sm sm:text-base md:text-lg font-medium hover:bg-gray-800 transition-colors"
                >
                    Donate now
                </Link>
            )}
            {isOpen ? (
                <button
                    onClick={() => setIsOpen(false)}
                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black text-white flex items-center justify-center pointer-events-all"
                    aria-label="Close menu"
                >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-black text-white flex items-center justify-center pointer-events-all"
                    aria-label="Open menu"
                >
                    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
            )}
        </div>
    </header>
    )
}