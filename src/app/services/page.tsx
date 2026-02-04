'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const stages = [
    {
        id: "01",
        title: "The Source",
        subtitle: "Recording & Capture",
        description: "It starts with the signal. Our acoustically treated rooms and world-class microphone locker ensure that the source is captured with absolute fidelity. Whether it's a whisper or a scream, we frame it perfectly.",
        image: "/must.jpg",
        specs: ["Shure SM7B / MV7", "Rodecaster Pro II", "Acoustically Treated"]
    },
    {
        id: "02",
        title: "The Image",
        subtitle: "Video Production",
        description: "Audio is only half the story. Our multi-camera 4K setup turns your conversation into a broadcast-quality show. Dynamic lighting, color grading, and professional direction.",
        image: "/digital branding.jpg",
        specs: ["Sony A7S III", "Blackmagic Design", "Aputure Lighting"]
    },
    {
        id: "03",
        title: "The Polish",
        subtitle: "Post-Production",
        description: "Where the magic happens. We edit, mix, and master your content. We remove the noise and enhance the signal, adding sound design and motion graphics to elevate the experience.",
        image: "/post.jpg",
        specs: ["DaVinci Resolve", "Logic Pro X", "Custom Sound Design"]
    },
    {
        id: "04",
        title: "The Airwaves",
        subtitle: "Distribution",
        description: "We don't just hand you a file. We help you frame your release strategy, optimizing your content for Spotify, Apple Podcasts, and YouTube.",
        image: "/drone.jpg",
        specs: ["RSS Feed Management", "SEO Optimization", "Social Clips"]
    }
];

export default function ServicesPage() {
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
                        <source src="/services_bg.mp4" type="video/mp4" />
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
                                    The Process.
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
                <p className="text-gray-500 max-w-xl mb-32 text-xl leading-relaxed">
                    Our process is a closed loop of quality. From the first sound wave to the final broadcast, we control every variable.
                </p>

                <div className="flex flex-col gap-32">
                    {stages.map((stage, i) => (
                        <motion.div
                            key={stage.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-20%" }}
                            transition={{ duration: 0.8 }}
                            className={`flex flex-col md:flex-row gap-8 md:gap-20 items-center ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                        >
                            {/* Image Side */}
                            <div className="w-full md:w-1/2">
                                <div className="relative aspect-video md:aspect-square overflow-hidden bg-neutral-900 border border-white/10">
                                    <Image
                                        src={stage.image}
                                        alt={stage.title}
                                        fill
                                        className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    />
                                    {/* ID Overlay */}
                                    <div className="absolute top-4 left-4 text-6xl font-black text-white/5 select-none z-10">
                                        {stage.id}
                                    </div>
                                </div>
                            </div>

                            {/* Text Side */}
                            <div className="w-full md:w-1/2">
                                <span className="text-accent font-mono text-xs tracking-widest uppercase mb-4 block">
                                    {stage.subtitle}
                                </span>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                                    {stage.title}
                                </h2>
                                <p className="text-gray-400 leading-relaxed mb-8 text-lg">
                                    {stage.description}
                                </p>

                                <div className="border-t border-white/10 pt-6">
                                    <h4 className="text-xs uppercase tracking-widest text-white/50 mb-3">Tech Specs</h4>
                                    <ul className="grid grid-cols-2 gap-2">
                                        {stage.specs.map(spec => (
                                            <li key={spec} className="text-sm font-mono text-white/80 flex items-center gap-2">
                                                <div className="w-1 h-1 bg-accent rounded-full" />
                                                {spec}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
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
