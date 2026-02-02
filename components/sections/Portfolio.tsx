"use client";

import { motion } from "framer-motion";

const spaces = [
    { title: "The Obsidian Pavilion", location: "Ojai, CA", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800" },
    { title: "Maison de Lumière", location: "Provence, FR", img: "https://images.unsplash.com/photo-1600607687940-4e524cb35a36?q=80&w=800" },
    { title: "Shinjuku Heights", location: "Tokyo, JP", img: "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=800" },
    { title: "Azure Coast Villa", location: "Amalfi, IT", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800" }
];

export function Portfolio() {
    return (
        <section id="spaces" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-24 flex flex-col md:flex-row justify-between items-end gap-12"
                >
                    <div className="max-w-xl text-left">
                        <span className="text-primary uppercase tracking-[0.4em] text-xs font-bold mb-4 block">The Curation</span>
                        <h2 className="text-4xl md:text-7xl font-serif">Spaces of Impact.</h2>
                    </div>
                    <p className="max-w-xs text-muted-foreground text-sm font-light leading-relaxed">
                        Each residence in our portfolio is selected for its unique relationship with light, volume, and environment.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    {spaces.map((space, i) => (
                        <motion.div
                            key={space.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group cursor-pointer"
                        >
                            <div className="aspect-[16/10] overflow-hidden mb-8 rounded-sm bg-muted/20 relative">
                                <motion.img
                                    whileHover={{ scale: 1.05 }}
                                    src={space.img}
                                    alt={space.title}
                                    className="w-full h-full object-cover transition-transform duration-1000"
                                />
                                <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                            </div>
                            <div className="flex justify-between items-end border-b border-primary/10 pb-4">
                                <div>
                                    <h3 className="text-2xl font-serif group-hover:text-primary transition-colors">{space.title}</h3>
                                    <p className="text-xs uppercase tracking-widest text-muted-foreground mt-1">{space.location}</p>
                                </div>
                                <span className="text-[10px] tracking-widest uppercase font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    View Space
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
