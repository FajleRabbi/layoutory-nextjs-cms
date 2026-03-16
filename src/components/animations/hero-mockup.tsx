"use client"

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function HeroMockup() {
    const containerRef = useRef<HTMLDivElement>(null)

    // Parallax / Scroll animations
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    })

    const rotateX = useTransform(scrollYProgress, [0, 0.5], [20, 0])
    const translateY = useTransform(scrollYProgress, [0, 0.5], [100, 0])
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1])

    return (
        <div ref={containerRef} className="w-full max-w-5xl mx-auto mt-20 relative perspective-1000">

            {/* Container Motion Div tied to Scroll */}
            <motion.div
                style={{
                    rotateX,
                    y: translateY,
                    opacity
                }}
                className="relative aspect-[16/9] md:aspect-[21/9] glass-card rounded-3xl p-2 bg-white/40 dark:bg-slate-900/40"
            >

                {/* Infinite "Breathing" / Float motion */}
                <motion.div
                    animate={{
                        y: [-8, 8, -8],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="w-full h-full relative rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-xl"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 mix-blend-overlay"></div>

                    <div className="absolute inset-x-0 top-0 h-10 border-b border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-900/50 backdrop-blur-md flex items-center px-4 gap-2 z-20">
                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                        <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>

                    {/* Abstract UI Mockup */}
                    <div className="pt-16 p-8 grid grid-cols-12 gap-6 h-full opacity-80 relative z-10">

                        {/* Sidebar Mockup */}
                        <motion.div
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="col-span-3 h-full rounded-xl bg-slate-200/50 dark:bg-slate-700/50 hidden md:block"
                        ></motion.div>

                        {/* Main Content Area */}
                        <div className="col-span-12 md:col-span-9 flex flex-col gap-6">

                            {/* Top Hero Block */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="h-32 w-full rounded-xl bg-indigo-500/20"
                            ></motion.div>

                            {/* Bottom Cards Row */}
                            <div className="grid grid-cols-3 gap-6 flex-1">
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: 0.5, duration: 0.8 }}
                                    className="rounded-xl bg-purple-500/20"
                                ></motion.div>
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ delay: 0.6, duration: 0.8 }}
                                    className="rounded-xl bg-slate-200/50 dark:bg-slate-700/50"
                                ></motion.div>
                                <motion.div
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ delay: 0.7, duration: 0.8 }}
                                    className="rounded-xl bg-slate-200/50 dark:bg-slate-700/50"
                                ></motion.div>
                            </div>
                        </div>

                    </div>
                </motion.div>
            </motion.div>
        </div>
    )
}
