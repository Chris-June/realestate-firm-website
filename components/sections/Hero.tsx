"use client";

import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24">
            <div className="max-w-6xl mx-auto md:mx-0 z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="mb-8 overflow-hidden"
                >
                    <motion.span
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="inline-block text-primary text-xs tracking-[0.6em] uppercase font-bold"
                    >
                        Spatial Excellence
                    </motion.span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="text-7xl md:text-9xl font-serif font-light tracking-tight leading-[0.9] mb-12"
                >
                    Define your <br />
                    <span className="italic">Perspective.</span>
                </motion.h1>

                <div className="flex flex-col md:flex-row gap-12 items-start">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="max-w-md text-lg text-muted-foreground font-light leading-relaxed"
                    >
                        Aura Architecture & Real Estate bridges the gap between structure and soul. We curate spaces that invite the light in and define the narrative of your lifestyle.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, delay: 1 }}
                        className="flex items-center gap-6"
                    >
                        <div className="w-[1px] h-24 bg-primary/20" />
                        <div className="flex flex-col gap-2">
                            <span className="text-[10px] uppercase tracking-widest text-primary/60 font-medium">Curating in</span>
                            <span className="text-xl font-serif">Beverly Hills • Tokyo • Paris</span>
                        </div>
                    </motion.div>
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ delay: 1.5, duration: 2 }}
                className="absolute bottom-12 left-6 md:left-12 flex items-center gap-4 text-[10px] tracking-[0.4em] uppercase font-bold text-muted-foreground"
            >
                <span>Discover the light</span>
                <div className="w-12 h-[1px] bg-muted-foreground" />
            </motion.div>
        </section>
    );
}
