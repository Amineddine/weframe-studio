'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
    { name: 'Episodes', href: '/episodes' },
    { name: 'Services', href: '/services' },
    { name: 'Studio', href: '/studio' },
    { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    return (
        <>
            <nav
                className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 pt-6 pb-6`}
            >
                <div className="w-full px-8 md:px-24 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="relative z-50">
                        <span className="text-xl md:text-2xl font-light tracking-wide text-white">WeFrameStudio</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link, index) => (
                            <span key={link.name} className="flex items-center">
                                <Link
                                    href={link.href}
                                    className="text-lg md:text-xl font-medium tracking-tight text-white hover:text-white/80 transition-colors"
                                >
                                    {link.name}
                                </Link>
                                {index < navLinks.length - 1 && (
                                    <span className="text-white/50 mx-2 text-lg">/</span>
                                )}
                            </span>
                        ))}
                    </div>

                    {/* Menu Button (Mobile) */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="relative z-50 flex flex-col items-center justify-center w-12 h-12 gap-1.5 md:hidden"
                        aria-label="Toggle menu"
                    >
                        <motion.span
                            animate={isOpen ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-white block"
                        />
                        <motion.span
                            animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="w-6 h-0.5 bg-white block"
                        />
                        <motion.span
                            animate={isOpen ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-white block"
                        />
                    </button>
                </div>
            </nav>

            {/* Full Screen Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-40 bg-black"
                    >
                        <div className="container-custom h-full flex flex-col justify-center">
                            <nav className="flex flex-col gap-4">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, x: -50 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -50 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="text-display font-serif text-white hover:text-white/70 transition-colors block"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* Menu Footer */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="mt-16 flex flex-col gap-4 text-white/50"
                            >
                                <p className="text-sm">Get in touch</p>
                                <a
                                    href="mailto:studio@weframemedia.com"
                                    className="text-lg hover:text-white transition-colors"
                                >
                                    studio@weframemedia.com
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
