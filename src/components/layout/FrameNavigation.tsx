'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { name: 'Episodes', href: '/episodes' },
    { name: 'Services', href: '/services' },
    { name: 'The Studio', href: '/studio' },
    { name: 'Contact', href: '/contact' },
];

export default function FrameNavigation() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* --- THE FRAME (4 Corners) --- */}

            {/* Top Left: BRAND */}
            <div className="fixed top-6 left-6 md:top-8 md:left-8 z-50 mix-blend-difference">
                <Link href="/" className="group">
                    <span className="block text-sm font-bold tracking-widest uppercase text-white">WeFrame Studio</span>
                    <span className="block text-[10px] text-white/60 tracking-[0.3em] group-hover:tracking-[0.5em] transition-all duration-500">
                        Audio / Visual
                    </span>
                </Link>
            </div>

            {/* Top Right: MENU TRIGGER */}
            <div className="fixed top-6 right-6 md:top-8 md:right-8 z-50 mix-blend-difference">
                <button
                    onClick={() => setIsOpen(true)}
                    className="group flex items-center gap-3 text-white"
                >
                    <span className="hidden md:block text-xs font-medium tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Menu
                    </span>
                    <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
                        <Menu size={16} />
                    </div>
                </button>
            </div>

            {/* Top Center: NAVIGATION LINKS */}
            <div className="fixed top-6 left-1/2 -translate-x-1/2 md:top-8 z-50 mix-blend-difference hidden md:flex gap-8">
                <Link href="/episodes" className="text-xs font-bold tracking-widest uppercase text-white/60 hover:text-white transition-colors">Episodes</Link>
                <Link href="/services" className="text-xs font-bold tracking-widest uppercase text-white/60 hover:text-white transition-colors">Services</Link>
                <Link href="/contact" className="text-xs font-bold tracking-widest uppercase text-white/60 hover:text-white transition-colors">Contact</Link>
            </div>

            {/* Bottom Left: STATUS */}
            <div className="fixed bottom-6 left-6 md:bottom-8 md:left-8 z-50 mix-blend-difference hidden md:block">
                <div className="flex items-center gap-3">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                    <span className="text-xs font-mono text-white/80">
                        STUDIO STATUS: <span className="text-white">LIVE</span>
                    </span>
                </div>
            </div>

            {/* Bottom Right: CTA */}
            <div className="fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50">
                <Link
                    href="/contact"
                    className="flex items-center gap-3 group"
                >
                    <span className="text-xs font-bold tracking-widest uppercase text-white group-hover:text-accent transition-colors">
                        Book Session
                    </span>
                    <div className="w-2 h-2 bg-white group-hover:bg-accent transition-colors rotate-45" />
                </Link>
            </div>


            {/* --- FULL SCREEN MENU OVERLAY --- */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'tween', ease: [0.76, 0, 0.24, 1], duration: 0.8 }}
                        className="fixed inset-0 z-[60] bg-[#0a0a0a] text-white flex flex-col justify-between p-8 md:p-16"
                    >
                        {/* Close Button */}
                        <div className="absolute top-6 right-6 md:top-8 md:right-8">
                            <button
                                onClick={() => setIsOpen(false)}
                                className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        {/* Menu Content */}
                        <div className="flex-grow flex flex-col justify-center">
                            <nav className="flex flex-col gap-6 md:gap-8">
                                {navLinks.map((link, index) => (
                                    <motion.div
                                        key={link.name}
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.3 + (index * 0.1), duration: 0.5 }}
                                    >
                                        <Link
                                            href={link.href}
                                            onClick={() => setIsOpen(false)}
                                            className="text-5xl md:text-8xl font-bold tracking-tighter hover:text-white/70 transition-colors block leading-none"
                                        >
                                            {link.name}
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>
                        </div>

                        {/* Menu Footer */}
                        <div className="flex justify-between items-end border-t border-white/10 pt-8">
                            <div className="text-sm text-gray-500">
                                <p>Marrakech, Morocco</p>
                                <p>Est. 2024</p>
                            </div>
                            <div className="flex gap-6">
                                <a href="#" className="text-sm hover:underline">Instagram</a>
                                <a href="#" className="text-sm hover:underline">Spotify</a>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
