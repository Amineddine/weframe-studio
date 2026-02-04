'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

const episodes = [
    { id: 1, title: "The Creative Mind", guest: "Sarah J.", duration: "45:00", image: "/ep1.jpg" },
    { id: 2, title: "Future Tech Talks", guest: "David K.", duration: "32:15", image: "/ep2.jpg" },
    { id: 3, title: "Sonic Landscapes", guest: "Echo V.", duration: "58:30", image: "/ep3.jpg" },
];

export default function FeaturedEpisodes() {
    return (
        <section className="py-20 md:py-32 bg-black text-white relative border-t border-white/5">
            <div className="container-custom">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <h2 className="text-headline font-light uppercase tracking-tighter">The Tapes</h2>
                    <p className="text-accent font-mono text-sm">[ RECENT BROADCASTS ]</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {episodes.map((ep, i) => (
                        <motion.div
                            key={ep.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group cursor-pointer relative"
                        >
                            {/* Image Container */}
                            <div className="aspect-square bg-neutral-900 mb-6 overflow-hidden relative border border-white/10 group-hover:border-white/30 transition-colors">
                                <img
                                    src={ep.image}
                                    alt={ep.title}
                                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-10">
                                    <div className="w-16 h-16 rounded-full border border-white flex items-center justify-center bg-white text-black transform scale-0 group-hover:scale-100 transition-transform duration-300">
                                        <Play fill="currentColor" size={24} />
                                    </div>
                                </div>
                            </div>

                            {/* Meta */}
                            <div className="flex justify-between items-start border-b border-white/10 pb-4 group-hover:border-white/50 transition-colors">
                                <div>
                                    <h3 className="text-xl font-medium mb-1">{ep.title}</h3>
                                    <p className="text-white/50 text-sm">w/ {ep.guest}</p>
                                </div>
                                <span className="text-xs font-mono border border-white/20 px-2 py-1 rounded-full">{ep.duration}</span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
