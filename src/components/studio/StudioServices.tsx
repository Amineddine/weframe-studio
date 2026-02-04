'use client';

import { motion } from 'framer-motion';

const services = [
    {
        id: "01",
        title: "Audio Recording",
        description: "Pristine sound capture in our acoustically treated rooms using industry-standard microphones."
    },
    {
        id: "02",
        title: "Video Production",
        description: "Multi-camera 4K setup to turn your conversation into a visually engaging show."
    },
    {
        id: "03",
        title: "Post-Processing",
        description: "Mixing, mastering, and editing. We polish the raw material into a broadcast-ready gem."
    },
    {
        id: "04",
        title: "Distribution",
        description: "Strategy and publishing to all major platforms (Spotify, Apple, YouTube)."
    },
];

export default function StudioServices() {
    return (
        <section className="py-20 md:py-32 bg-neutral-900/20 text-white border-t border-white/5">
            <div className="container-custom">
                <div className="mb-20">
                    <h2 className="text-headline font-light uppercase tracking-tighter mb-4">The Process</h2>
                    <p className="text-gray-400 max-w-xl">From concept to airwaves. We handle every technical aspect so you can focus on the conversation.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-24">
                    {services.map((service, i) => (
                        <motion.div
                            key={service.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group"
                        >
                            <span className="text-accent font-mono text-sm block mb-8 border-l border-accent pl-4 tracking-widest opacity-80">
                                {service.id}
                            </span>
                            <h3 className="text-3xl md:text-4xl font-light mb-6 group-hover:text-white/80 transition-colors tracking-tight">
                                {service.title}
                            </h3>
                            <p className="text-gray-500 leading-loose group-hover:text-gray-400 transition-colors text-lg max-w-sm">
                                {service.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
