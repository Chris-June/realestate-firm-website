"use client";

import { motion } from "framer-motion";
import { Compass } from "lucide-react";

export function Navigation() {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-10"
        >
            <div className="flex items-center gap-3 group cursor-pointer">
                <Compass className="text-primary w-6 h-6 group-hover:rotate-45 transition-transform duration-500" />
                <span className="text-xl font-serif tracking-widest uppercase font-medium">Aura</span>
            </div>

            <div className="hidden md:flex items-center gap-10">
                {["Spaces", "Narrative", "Living", "Inquiry"].map((item) => (
                    <a
                        key={item}
                        href={`#${item.toLowerCase()}`}
                        className="text-[10px] uppercase tracking-[0.4em] font-medium text-muted-foreground hover:text-primary transition-colors"
                    >
                        {item}
                    </a>
                ))}
            </div>

            <button className="px-6 py-2 border border-primary/20 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-primary/10 transition-all rounded-full">
                The Portfolio
            </button>
        </motion.nav>
    );
}
