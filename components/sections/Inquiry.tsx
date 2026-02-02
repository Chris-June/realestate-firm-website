"use client";

import { motion } from "framer-motion";

export function Inquiry() {
    return (
        <section id="inquiry" className="py-40 px-6 md:px-12 lg:px-24">
            <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-12"
                >
                    <span className="text-primary tracking-[0.5em] uppercase text-xs font-bold block">The Portal</span>
                    <h2 className="text-5xl md:text-8xl font-serif">Begin the <span className="italic">Inquiry.</span></h2>
                    <p className="max-w-xl mx-auto text-xl text-muted-foreground font-light leading-relaxed">
                        Whether you are acquiring or curating, our team is ready to provide the perspective you need to move forward.
                    </p>

                    <div className="flex flex-col items-center gap-12 pt-12">
                        <a
                            href="mailto:private@aura-estate.com"
                            className="text-4xl md:text-5xl font-serif border-b-2 border-primary/10 hover:border-primary transition-all pb-4 text-primary"
                        >
                            private@aura-estate.com
                        </a>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-primary/10 w-full text-left">
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">West Coast</h4>
                                <p className="text-sm text-muted-foreground">9255 Sunset Blvd, Los Angeles</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">European</h4>
                                <p className="text-sm text-muted-foreground">31 Avenue George V, Paris</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Asia Pacific</h4>
                                <p className="text-sm text-muted-foreground">2-10-2 Roppongi, Tokyo</p>
                            </div>
                            <div>
                                <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4">Mediterranean</h4>
                                <p className="text-sm text-muted-foreground">Passeig de Gràcia, Barcelona</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <footer className="mt-40 pt-12 border-t border-primary/10 w-full flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
                    <span className="text-[10px] tracking-[0.4em] uppercase font-bold">© Aura Real Estate 2026</span>
                    <div className="flex gap-8 text-[10px] tracking-[0.4em] uppercase font-bold">
                        <span>Aspirational Living</span>
                        <span>Privacy</span>
                        <span>Terms</span>
                    </div>
                </footer>
            </div>
        </section>
    );
}
