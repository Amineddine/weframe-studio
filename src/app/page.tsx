'use client';

import { motion } from 'framer-motion';
import FeaturedEpisodes from '@/components/studio/FeaturedEpisodes';
import StudioServices from '@/components/studio/StudioServices';
import StudioGear from '@/components/studio/StudioGear';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="w-full bg-black min-h-screen">
      {/* HERO SECTION: The Frame */}
      <section className="relative h-screen w-full flex flex-col justify-between p-6 md:p-8 overflow-hidden">

        {/* Background (Subtle) */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/50 z-10" />
          <video
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-full object-cover opacity-70"
          >
            <source src="/skodauk.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Empty Top Space (For Frame Nav) */}
        <div className="h-20" />

        {/* Spacer to push text down (Replacing Central Visual) */}
        <div className="flex-grow" />

        {/* Bottom Asymmetric Typography */}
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
                  We Frame The Sound.
                </h1>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="md:w-64 text-right md:text-left hidden md:block"
              >
                <p className="text-sm text-gray-400 leading-relaxed">
                  A sanctuary for sound. WeFrame Studio is where technical precision meets creative chaos.
                </p>
                <div className="mt-6 flex justify-end md:justify-start">
                  <span className="text-xs font-mono text-accent">[ SCROLL ]</span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* SPACER BLOCK */}
      <div className="h-48 md:h-64 bg-black w-full" />

      {/* 2. THE PROCESS (Services) */}
      <div className="relative z-10 bg-black">
        <StudioServices />
      </div>

      {/* SPACER BLOCK */}
      <div className="h-48 md:h-64 bg-black w-full" />

      {/* 3. THE TAPES (Featured Episodes) */}
      <div className="relative z-10 bg-black">
        <FeaturedEpisodes />
      </div>

      {/* SPACER BLOCK */}
      <div className="h-48 md:h-64 bg-black w-full" />

      {/* 4. THE ARSENAL (Gear) */}
      <div className="relative z-10 bg-black">
        <StudioGear />
      </div>

      {/* FINAL SPACER BEFORE FOOTER */}
      <div className="h-32 md:h-48 bg-black w-full" />

    </div>
  );
}
