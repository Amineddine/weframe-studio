'use client';

import { motion } from 'framer-motion';

const gear = [
    { name: "Shure SM7B", type: "Microphone", spec: "Cardioid Dynamic" },
    { name: "Rodecaster Pro II", type: "Interface", spec: "Integrated Production" },
    { name: "Sony A7S III", type: "Camera", spec: "4K 120fps 10-bit" },
    { name: "Aputure 300d II", type: "Lighting", spec: "Daylight Balanced" },
    { name: "DaVinci Resolve", type: "Software", spec: "Color & Editing" },
    { name: "Acoustic Treatment", type: "Room", spec: "Custom Panels" },
];

export default function StudioGear() {
    return (
        <section className="py-20 md:py-32 bg-black text-white relative border-t border-white/5 overflow-hidden">

            {/* Background Text Decor */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
                <span className="text-[20vw] font-bold tracking-tighter leading-none whitespace-nowrap">
                    ARSENAL
                </span>
            </div>

            <div className="container-custom relative z-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <h2 className="text-3xl md:text-5xl font-light uppercase tracking-tighter">The Arsenal</h2>
                    <p className="text-gray-500 text-sm max-w-xs text-right mt-4 md:mt-0">
                        Tools of the trade. We use only the best to ensure your signal is clear and your image is crisp.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {gear.map((item, i) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05 }}
                            className="aspect-square border border-white/10 flex flex-col justify-between p-4 hover:bg-neutral-900 transition-colors"
                        >
                            <span className="text-xs text-white/40 uppercase tracking-wider">{item.type}</span>
                            <div>
                                <h3 className="font-bold text-lg leading-tight mb-1">{item.name}</h3>
                                <p className="text-[10px] text-accent font-mono">{item.spec}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
