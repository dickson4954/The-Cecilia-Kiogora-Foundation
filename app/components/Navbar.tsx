'use client';

import Image from 'next/image';
import { useState } from 'react';

interface NavbarProps {
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

export default function Navbar({ isOpen, setIsOpen }: NavbarProps){
    const [isDonateHovered, setIsDonateHovered] = useState(false);

    return(
    <nav className="absolute top-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 z-50 shadow-sm">
      
        <div className="flex items-center">
            <Image 
                src="/image.svg" 
                alt="The Cecilia Kiogora Foundation Logo"
                width={200}
                height={80}
                className="h-10 sm:h-14 w-auto"
            />
        </div>

       
        <div className="flex items-center gap-3">
            {!isOpen && (
                <button
                    onMouseEnter={() => setIsDonateHovered(true)}
                    onMouseLeave={() => setIsDonateHovered(false)}
                    className="px-6 py-3 sm:px-8 sm:py-4 rounded-full bg-black text-white text-base sm:text-lg font-medium hover:bg-gray-800 transition-all duration-300 overflow-hidden"
                >
                    <div className="relative w-full h-6 sm:h-7">
                        <span 
                            className={`absolute left-0 w-full transition-transform duration-300 ease-out ${isDonateHovered ? '-translate-y-full' : 'translate-y-0'}`}
                        >
                            Donate Now
                        </span>
                        <span 
                            className={`absolute left-0 w-full transition-transform duration-300 ease-out ${isDonateHovered ? 'translate-y-0' : 'translate-y-full'}`}
                        >
                            Thank You!
                        </span>
                    </div>
                </button>
            )}
            
            {isOpen ? (
                <button
                    onClick={() => setIsOpen(false)}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black text-white flex items-center justify-center pointer-events-all hover:bg-gray-800 transition-colors"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            ) : (
                <button
                    onClick={() => setIsOpen(true)}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black text-white flex items-center justify-center pointer-events-all hover:bg-gray-800 transition-colors"
                >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
            )}
        </div>
    </nav>
    )
}