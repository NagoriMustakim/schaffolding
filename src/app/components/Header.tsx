'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    return (
        <header className="fixed w-full z-50">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <div className="flex items-center">
                            <div className="relative w-12 h-8 sm:w-16 sm:h-10">
                                <Image
                                    src="/gglogo.png"
                                    alt="Vmenterprise Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    {/* Desktop Navigation Links */}
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <Link
                                href="/"
                                className="text-blue-500 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-bold transition-colors duration-200"
                            >
                                Home
                            </Link>
                            <Link
                                href="/about"
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-bold transition-colors duration-200"
                            >
                                About Us
                            </Link>
                            <Link
                                href="/"
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-bold transition-colors duration-200"
                            >
                                VM Enterprise Scaffolding
                            </Link>
                            <Link
                                href="/scaffolding-erection-work"
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-bold transition-colors duration-200"
                            >
                                Scaffolding Erection work
                            </Link>
                            <Link
                                href="/gallery"
                                className="text-white hover:text-gray-300 px-3 py-2 rounded-md text-sm font-bold transition-colors duration-200"
                            >
                                Our Gallery
                            </Link>
                        </div>
                    </div>

                    {/* Contact Button */}
                    <div className="hidden md:block">
                        <a href="tel:+919913831984">
                            <button className="bg-blue-900 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-bold uppercase flex items-center transition-colors duration-200">
                                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                Contact Us
                            </button>
                        </a>
                    </div>


                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={toggleMenu}
                            className="text-white hover:text-blue-300 focus:outline-none focus:text-gray-300"
                        >
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {isMenuOpen && (
                    <div className="md:hidden">
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-black bg-opacity-90 backdrop-blur-sm rounded-b-lg">
                            <Link
                                href="/"
                                className="text-blue-500 block px-3 py-2 rounded-md text-base font-bold uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Home
                            </Link>
                            <Link
                                href="/about"
                                className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-bold uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                About Us
                            </Link>
                            <Link
                                href="/"
                                className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-bold uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                VM Enterprise Scaffolding
                            </Link>
                            <Link
                                href="/scaffolding-erection-work"
                                className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-bold uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Scaffolding Erection work
                            </Link>
                            <Link
                                href="/gallery"
                                className="text-white hover:text-gray-300 block px-3 py-2 rounded-md text-base font-bold uppercase"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                Our Gallery
                            </Link>
                            <a
                                href="tel:+919913831984"
                                className="w-full bg-blue-900 hover:bg-blue-600 text-white px-3 py-2 rounded-md text-base font-bold uppercase flex items-center justify-center transition-colors duration-200"
                            >
                                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                Contact Us
                            </a>

                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}