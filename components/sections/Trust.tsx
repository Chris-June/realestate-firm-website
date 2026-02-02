"use client";

import { motion } from "framer-motion";

const stats = [
    { label: "Portfolio Value", value: "$4.8B+" },
    { label: "Spaces Curated", value: "1,240" },
    { label: "Global Reach", value: "12 Cities" },
    { label: "Year Founded", value: "2008" }
];

export function Trust() {
    return (
        <section id="living" className="py-32 px-6 md:px-12 lg:px-24">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-24">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-serif mb-6"
                    >
                        Built on Trust.
                    </motion.h2>
                    <p className="max-w-2xl mx-auto text-muted-foreground font-light text-lg">
                        Our reputation is built on the unwavering quality of the environments we represent and the trust of our international clients.
                    </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-primary/10 border border-primary/10">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-background py-16 px-8 flex flex-col items-center group hover:bg-secondary/5 transition-colors"
                        >
                            <span className="text-4xl md:text-5xl font-serif mb-4 group-hover:scale-110 transition-transform">{stat.value}</span>
                            <span className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-bold">{stat.label}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="mt-32 p-12 md:p-24 border border-primary/10 bg-secondary/10 flex flex-col items-center text-center rounded-sm"
                >
                    <span className="text-primary italic text-6xl mb-8 font-serif leading-none">"</span>
                    <p className="text-3xl md:text-5xl font-serif italic mb-12 leading-tight max-w-4xl text-foreground">
                        Aura doesn&apos;t just sell houses. They identify the environmental context for the next chapter of your life.
                    </p>
                    <div className="flex flex-col items-center gap-2">
                        <span className="uppercase tracking-widest text-xs font-bold">Sebastian Vance</span>
                        <span className="text-muted-foreground text-[10px] tracking-widest uppercase">Philanthropist & Client</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
