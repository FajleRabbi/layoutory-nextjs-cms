"use client"

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MonitorSmartphone, Layout, Code, Sparkles, Paintbrush, Briefcase } from 'lucide-react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Badge } from '@/components/ui/badge'

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger)
}

export function StackedCaseStudies({ caseStudies }: { caseStudies: any[] }) {
    const containerRef = useRef<HTMLDivElement>(null)

    useGSAP(() => {
        if (!containerRef.current) return

        const cards = gsap.utils.toArray('.js-stacked-card') as HTMLElement[]
        const cardInners = gsap.utils.toArray('.js-stacked-card-inner') as HTMLElement[]

        cards.forEach((card, index) => {
            // We don't scale the very last card
            if (index === cards.length - 1) return

            // Scale DOWN the inner current card when the NEXT wrapping card scrolls up
            gsap.to(cardInners[index], {
                scale: 0.92,
                transformOrigin: "top center",
                scrollTrigger: {
                    trigger: cards[index + 1],
                    start: "top bottom",
                    end: "top 10%",
                    scrub: 1,
                }
            })
        })
    }, { scope: containerRef })

    const displayStudies = caseStudies.slice(0, 4)

    return (
        <div ref={containerRef} className="js-stacked-container max-w-5xl mx-auto flex flex-col gap-12 pb-24">
            {displayStudies.map((study, index) => {
                // Alternating card colors
                const bgColors = [
                    "bg-[#111111]", // Dark
                    "bg-[#1e1e1e]", // Darker grey
                    "bg-[#222222]", // Charcoal
                    "bg-[#1a1a2e]", // Dark navy
                ]
                const color = bgColors[index % bgColors.length]

                return (
                    <div key={study.id} className="js-stacked-card sticky top-4 md:top-8 w-full group pt-2">
                        <div className={`js-stacked-card-inner w-full h-full rounded-[2.5rem] ${color} text-white p-8 md:p-12 shadow-2xl border border-white/10 overflow-hidden relative transition-shadow`}>
                            {/* Background glow based on index */}
                            <div className="absolute -top-32 -right-32 w-64 h-64 bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none"></div>

                            <div className="flex flex-col md:flex-row gap-8 md:gap-12 h-full z-10 relative">
                                {/* Left: Image block (matches reference "Holo graphic design" block) */}
                                <div className="w-full md:w-5/12 aspect-square md:aspect-auto relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 flex-shrink-0 group/img shadow-[inset_0_-10px_30px_rgba(0,0,0,0.5)]">
                                    {(() => {
                                        let finalImage = '/images/mockups/catalog_1.jpg'
                                        if (index === 0 || index === 1) finalImage = '/images/mockups/catalog_1.jpg'
                                        else if (index === 2) finalImage = '/images/mockups/catalog_2.png'
                                        else if (index === 3) finalImage = '/images/mockups/catalog_3.png'

                                        return (
                                            <Image
                                                src={finalImage}
                                                alt={study.title || "Case Study"}
                                                fill
                                                unoptimized
                                                className="object-cover object-left-top group-hover/img:scale-105 transition-transform duration-1000 opacity-95"
                                            />
                                        )
                                    })()}

                                    {/* Subdued overlay gradient so the text/arrow is visible */}
                                    <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/80 to-transparent pointer-events-none mix-blend-multiply"></div>

                                    {/* Inner Top-left title over image */}
                                    <div className="absolute top-6 left-6 max-w-[60%]">
                                        <h3 className="text-white font-heading font-bold text-xl md:text-2xl leading-tight drop-shadow-md">
                                            {study.title}
                                        </h3>
                                    </div>

                                    {/* Inner Top-right arrow button */}
                                    <Link href={`/case-studies/${study.slug}`} className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform">
                                        <ArrowRight className="w-5 h-5" />
                                    </Link>
                                </div>

                                {/* Right: Text and bottom pill block */}
                                <div className="w-full md:w-7/12 flex flex-col justify-between py-2">
                                    <div>
                                        <Badge variant="outline" className="text-indigo-300 border-indigo-400/30 mb-6 bg-indigo-900/20">
                                            {study.industry}
                                        </Badge>
                                        <h2 className="font-heading text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 text-white">
                                            {study.client_type || 'Case Study'}
                                        </h2>
                                        <p className="text-lg text-slate-300 font-medium leading-relaxed max-w-md">
                                            {study.overview || 'Explore how we transformed complex technical problems into elegant user experiences.'}
                                        </p>
                                    </div>

                                    {/* Bottom Pill (matches the team members pill in reference) */}
                                    <div className="mt-12 bg-gradient-to-r from-emerald-400/90 to-teal-400/90 rounded-[2rem] p-4 flex items-center justify-between shadow-xl">
                                        <div className="flex items-center gap-3">
                                            <span className="text-white text-base font-semibold leading-tight ml-2 pl-2">
                                                View Full Project Details
                                            </span>
                                        </div>
                                        <Link href={`/case-studies/${study.slug}`} className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center transition-colors">
                                            <ArrowRight className="w-5 h-5 text-white" />
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )
            })}
        </div >
    )
}
