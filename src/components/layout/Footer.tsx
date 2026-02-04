'use client';

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-black text-white py-32 md:py-48 relative overflow-hidden">
            {/* Massive CTA */}
            {/* Massive CTA */}
            <div className="container-custom text-center">
                <Link href="/contact" className="block group">
                    <h2 className="text-[12vw] font-serif italic leading-none text-white/20 group-hover:text-white transition-colors duration-500">
                        LET'S
                    </h2>
                    <h2 className="text-[12vw] font-black leading-none tracking-tighter text-white/20 group-hover:text-accent transition-colors duration-500">
                        RECORD
                    </h2>
                </Link>
            </div>

            {/* Bottom Links */}
            <div className="container-custom mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-gray-500">
                <div>
                    <span className="block text-white mb-4">Studio</span>
                    <p>Marrakech, Morocco</p>
                    <p>Gueliz, Plaza 44</p>
                </div>
                <div>
                    <span className="block text-white mb-4">Socials</span>
                    <ul className="space-y-2">
                        <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Spotify</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">YouTube</a></li>
                    </ul>
                </div>
                <div>
                    <span className="block text-white mb-4">Legal</span>
                    <ul className="space-y-2">
                        <li><Link href="#" className="hover:text-white transition-colors">Privacy</Link></li>
                        <li><Link href="#" className="hover:text-white transition-colors">Terms</Link></li>
                    </ul>
                </div>
                <div className="text-right flex flex-col justify-end">
                    <p>© {new Date().getFullYear()} WeFrame Studio</p>
                    <p className="text-xs mt-1">Division of WeFrame Media</p>
                </div>
            </div>
        </footer>
    );
}
