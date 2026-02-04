'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const episodes = [
    { id: 1, title: "The Creative Mind", guest: "Sarah J.", image: "/ep1.jpg", tags: ["Design", "Art"] },
    { id: 2, title: "Future Tech", guest: "David K.", image: "/ep2.jpg", tags: ["Tech", "AI"] },
    { id: 3, title: "Sonic Landscapes", guest: "Echo V.", image: "/ep3.jpg", tags: ["Music", "Sound"] },
    { id: 4, title: "Visual Storytelling", guest: "Marc R.", image: "/podcast.jpg", tags: ["Film", "Direction"] },
    { id: 5, title: "Production Value", guest: "Team WFM", image: "/production.jpg", tags: ["Behind the Scenes"] },
    { id: 6, title: "Post Process", guest: "Editors", image: "/post.jpg", tags: ["Editing", "Color"] },
];

export default function EpisodesPage() {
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
                        <source src="/episodes_bg.mp4" type="video/mp4" />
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
                                    The Archive.
                                </h1>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SPACER BLOCK */}
            <div className="h-32 md:h-48 bg-black w-full" />

            {/* MAIN CONTENT */}
            <div className="container-custom py-20">
                {/* Header (Secondary) */}
                <div className="mb-20 flex flex-col md:flex-row items-end justify-between gap-8 border-b border-white/10 pb-8">
                    <p className="md:w-1/3 text-gray-500 text-sm">
                        A collection of conversations, noise, and signal. Recorded live at WeFrame Studio.
                    </p>
                </div>

                {/* Filter */}
                <div className="flex gap-4 mb-12 text-sm font-mono text-gray-500 overflow-x-auto">
                    <span className="text-white border-b border-white pb-1">ALL</span>
                    <span className="hover:text-white transition-colors cursor-pointer">TECH</span>
                    <span className="hover:text-white transition-colors cursor-pointer">ART</span>
                    <span className="hover:text-white transition-colors cursor-pointer">BUSINESS</span>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
                    {episodes.map((ep, i) => (
                        <motion.div
                            key={ep.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className="group cursor-pointer"
                        >
                            <div className="relative aspect-[4/5] bg-neutral-900 mb-6 overflow-hidden">
                                <Image
                                    src={ep.image}
                                    alt={ep.title}
                                    fill
                                    className="object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                                    <span className="text-accent font-mono text-xs mb-2">LISTEN NOW</span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1">
                                <span className="text-xs font-mono text-gray-500">EP.{String(ep.id).padStart(2, '0')}</span>
                                <h3 className="text-2xl font-bold leading-tight group-hover:text-accent transition-colors">
                                    {ep.title}
                                </h3>
                                <p className="text-sm text-gray-400">w/ {ep.guest}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* BOTTOM SPACER */}
            <div className="h-32 md:h-48 bg-black w-full" />
        </div>
    );
}
