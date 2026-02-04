'use client';

import { motion } from 'framer-motion';

export default function ContactPage() {
    return (
        <div className="w-full bg-black min-h-screen">
            {/* HERO SECTION */}
            <section className="relative h-screen w-full flex flex-col justify-between p-6 md:p-8 overflow-hidden">
                {/* Background Video */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-black/50 z-10" />
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover opacity-70"
                    >
                        <source src="/contact_bg.mp4" type="video/mp4" />
                    </video>
                </div>

                {/* Empty Top Space */}
                <div className="h-20" />

                {/* Spacer */}
                <div className="flex-grow" />

                {/* Bottom Typography */}
                <div className="relative z-20 pb-12 md:pb-20">
                    <div className="container-custom mx-auto">
                        <div className="flex flex-col md:flex-row items-end justify-between gap-8">
                            <motion.div
                                initial={{ y: 50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ duration: 0.8 }}
                                className="w-full"
                            >
                                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white tracking-tighter text-left whitespace-nowrap">
                                    Open Channel.
                                </h1>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SPACER BLOCK */}
            <div className="h-32 md:h-48 bg-black w-full" />

            {/* MAIN CONTENT (Split Layout) */}
            <div className="flex flex-col md:flex-row min-h-screen">
                {/* Left Side: Info */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center border-r border-white/10">
                    <h2 className="text-3xl font-bold mb-8">Reach Out</h2>
                    <p className="text-gray-500 mb-12 max-w-sm text-lg">
                        Ready to frame your voice? Send us a signal. We respond on all frequencies.
                    </p>

                    <div className="space-y-6 font-mono text-sm text-white/80">
                        <div>
                            <span className="block text-xs text-accent mb-1">EMAIL</span>
                            <p className="text-xl">hello@weframemedia.com</p>
                        </div>
                        <div>
                            <span className="block text-xs text-accent mb-1">PHONE</span>
                            <p className="text-xl">+212 600 000 000</p>
                        </div>
                        <div>
                            <span className="block text-xs text-accent mb-1">HQ</span>
                            <p className="text-xl">Marrakech, Gueliz Plaza 44</p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="w-full md:w-1/2 p-8 md:p-16 flex items-center bg-neutral-950">
                    <form className="w-full max-w-md space-y-8">
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Identify Yourself</label>
                            <input
                                type="text"
                                placeholder="NAME / ARTIST"
                                className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Signal Frequency</label>
                            <input
                                type="email"
                                placeholder="EMAIL ADDRESS"
                                className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white outline-none transition-colors"
                            />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">The Message</label>
                            <textarea
                                rows={4}
                                placeholder="WHAT ARE WE RECORDING?"
                                className="w-full bg-transparent border-b border-white/20 py-4 text-xl focus:border-white outline-none transition-colors"
                            />
                        </div>

                        <button className="group flex items-center gap-4 text-xl font-bold tracking-tight hover:text-accent transition-colors">
                            <span>TRANSMIT SIGNAL</span>
                            <div className="w-8 h-[1px] bg-white group-hover:bg-accent transition-colors" />
                        </button>
                    </form>
                </div>
            </div>

            {/* BOTTOM SPACER */}
            <div className="h-32 md:h-48 bg-black w-full" />
        </div>
    );
}
