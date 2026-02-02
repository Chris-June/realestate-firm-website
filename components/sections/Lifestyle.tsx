"use client";

import { motion } from "framer-motion";

export function Lifestyle() {
    return (
        <section id="narrative" className="relative h-screen flex items-center overflow-hidden py-32 bg-secondary/20">
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
                <div className="relative order-2 lg:order-1">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5 }}
                        className="aspect-[4/5] bg-muted/20 relative rounded-sm overflow-hidden"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800"
                            alt="The Narrative"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
                    </motion.div>
                </div>

                <div className="order-1 lg:order-2">
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="space-y-10"
                    >
                        <span className="text-primary tracking-[0.4em] uppercase text-xs font-bold block">The Narrative</span>
                        <h2 className="text-4xl md:text-6xl font-serif">A Life in <br /> <span className="italic">Proximity.</span></h2>
                        <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed max-w-lg">
                            <p>
                                We believe that where you live dictates how you feel. Our specialty lies in identifying residences that aren't just addresses, but environments for personal growth and tranquility.
                            </p>
                            <p>
                                It&apos;s about the proximity to the things that matter—light, air, connection, and the quiet confidence of a home that understands you.
                            </p>
                        </div>
                        <div className="pt-6">
                            <button className="text-[10px] tracking-[0.3em] uppercase font-bold text-primary flex items-center gap-4 group">
                                Learn about our approach
                                <div className="w-12 h-[1px] bg-primary group-hover:w-20 transition-all duration-500" />
                            </button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
