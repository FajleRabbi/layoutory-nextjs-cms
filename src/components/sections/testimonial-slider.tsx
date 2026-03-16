"use client"

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

// Dummy logos for the ticker (duplicated to ensure seamless loop)
const LOGOS = [
    "Reverse", "unicell", "Walter.", "monosen", "Overcut", "Primex"
]
const EXTENDED_LOGOS = [...LOGOS, ...LOGOS, ...LOGOS]

const TESTIMONIALS = [
    {
        quote: "Neurex's a super interesting way of marrying old ways (sheets) with new ways (AI) to get a magical tool.",
        name: "Courtney",
        role: "Founder at Overcut",
        company: "Reverse",
        image: "/images/mockups/testimonial_user.png"
    },
    {
        quote: "Layoutory completely overhauled our outdated enterprise platform. The speed of execution and attention to visual detail using Next.js was unmatched.",
        name: "Sarah Jenkins",
        role: "CTO @ Apex Solutions",
        company: "Walter.",
        image: "/images/mockups/testimonial_user.png"
    },
    {
        quote: "The template kit we purchased saved us nearly $10,000 in agency design fees. Extremely well structured codebase, strictly typed.",
        name: "Marcus Vance",
        role: "Founder @ Aura Commerce",
        company: "unicell",
        image: "/images/mockups/testimonial_user.png"
    }
]

export function TestimonialSlider() {
    const [activeIndex, setActiveIndex] = useState(0)

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length)
    }

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
    }

    const currentT = TESTIMONIALS[activeIndex]

    return (
        <section className="relative z-10 w-full xl:py-24 mb-16 px-6 lg:px-8 bg-white dark:bg-slate-950 overflow-hidden">
            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes endless-marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        .animate-endless-marquee {
          animation: endless-marquee 20s linear infinite;
          /* Ensure it spans wide enough so jumping back looks seamless */
          width: max-content; 
        }
      `}} />

            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="font-heading text-4xl md:text-5xl lg:text-[56px] leading-[1.1] font-bold tracking-tight text-slate-900 dark:text-white">
                        Client experiences that<br />drive confidence
                    </h2>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/50 rounded-[3rem] p-8 md:p-12 lg:p-16 relative border border-slate-100 dark:border-slate-800">

                    {/* Main Card (Animated) */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-3 shadow-sm border border-slate-100 dark:border-slate-800 relative z-10 overflow-hidden min-h-[480px] md:min-h-[400px] flex">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="flex flex-col md:flex-row gap-8 lg:gap-12 w-full"
                            >
                                {/* Image side */}
                                <div className="w-full md:w-[35%] lg:w-[30%] shrink-0">
                                    <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[1.5rem] overflow-hidden bg-slate-100 dark:bg-slate-800 h-full">
                                        <Image
                                            src={currentT.image}
                                            alt={currentT.name}
                                            fill
                                            unoptimized
                                            className="object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Text Side */}
                                <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col justify-center py-6 md:py-10 pr-6 md:pr-10">
                                    <div className="flex items-center gap-2 mb-6">
                                        <div className="w-6 h-6 bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex justify-center items-center rounded-sm rounded-tl-xl font-bold text-xs italic">
                                            R
                                        </div>
                                        <span className="font-heading font-bold text-lg text-slate-900 dark:text-white tracking-tight">{currentT.company}</span>
                                    </div>

                                    <h3 className="font-heading text-xl md:text-2xl lg:text-[1.75rem] leading-snug font-bold text-slate-900 dark:text-white mb-8 md:mb-12 tracking-tight">
                                        {currentT.quote}
                                    </h3>

                                    <p className="text-slate-500 font-medium text-sm md:text-base">
                                        <span className="text-slate-900 dark:text-white font-bold">{currentT.name},</span> {currentT.role}
                                    </p>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* Controls */}
                    <div className="flex justify-center mt-12 mb-16 relative z-10">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={prevSlide}
                                className="w-12 h-12 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm"
                            >
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="w-12 h-12 rounded-full flex items-center justify-center bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm"
                            >
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </div>
                    </div>

                    {/* Endless Marquee Logos (Below Controls) */}
                    <div className="relative w-full overflow-hidden mask-images opacity-50 grayscale dark:invert pb-6 pt-4 border-t border-slate-200 dark:border-slate-800">
                        <div
                            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-slate-50 dark:from-slate-900/50 to-transparent z-10"
                        />
                        <div
                            className="pointer-events-none absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-slate-50 dark:from-slate-900/50 to-transparent z-10"
                        />
                        <div className="flex animate-endless-marquee items-center gap-16 md:gap-24">
                            {EXTENDED_LOGOS.map((logo, index) => (
                                <span key={index} className="whitespace-nowrap font-heading text-2xl md:text-3xl font-bold tracking-tight text-slate-700">
                                    {logo}
                                </span>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </section>
    )
}
