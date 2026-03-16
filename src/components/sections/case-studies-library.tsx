"use client"

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, LayoutTemplate } from 'lucide-react'

export function CaseStudiesLibrary({ caseStudies }: { caseStudies: any[] }) {
    const [activeIndustry, setActiveIndustry] = useState('All Industries')
    const [activeClientType, setActiveClientType] = useState('All Types')

    const indRef = useRef<HTMLDivElement>(null)
    const typeRef = useRef<HTMLDivElement>(null)

    const handleMouseDown = (e: React.MouseEvent, ref: React.RefObject<HTMLDivElement | null>) => {
        if (!ref.current) return;
        ref.current.dataset.isDown = 'true';
        ref.current.dataset.startX = (e.pageX - ref.current.offsetLeft).toString();
        ref.current.dataset.scrollLeft = ref.current.scrollLeft.toString();
    }

    const handleMouseLeaveOrUp = (ref: React.RefObject<HTMLDivElement | null>) => {
        if (!ref.current) return;
        ref.current.dataset.isDown = 'false';
    }

    const handleMouseMove = (e: React.MouseEvent, ref: React.RefObject<HTMLDivElement | null>) => {
        if (!ref.current || ref.current.dataset.isDown !== 'true') return;
        e.preventDefault();
        const startX = parseFloat(ref.current.dataset.startX || '0');
        const scrollLeft = parseFloat(ref.current.dataset.scrollLeft || '0');
        const x = e.pageX - ref.current.offsetLeft;
        const walk = (x - startX) * 2; // Scroll-fast multiplier
        ref.current.scrollLeft = scrollLeft - walk;
    }

    // Dynamic lists from data
    const industries = ['All Industries', ...Array.from(new Set(caseStudies.map(cs => cs.industry))).filter(Boolean)]
    const clientTypes = ['All Types', ...Array.from(new Set(caseStudies.map(cs => cs.client_type))).filter(Boolean)]

    // Filter 
    const filteredStudies = caseStudies.filter(cs => {
        const matchIndustry = activeIndustry === 'All Industries' || cs.industry === activeIndustry
        const matchType = activeClientType === 'All Types' || cs.client_type === activeClientType
        return matchIndustry && matchType
    })

    // Dummy fallback
    const displayStudies = caseStudies.length > 0 ? filteredStudies : [
        {
            id: "cs-1",
            title: "Scaling a FinTech dashboard for 10M+ users",
            slug: "fintech-dashboard-scale",
            industry: "FinTech",
            client_type: "Enterprise",
            overview: "We modernized the core infrastructure and UI for a leading financial institution.",
            featured_image: "/images/mockups/case_study_1.png"
        },
        {
            id: "cs-2",
            title: "Building an immersive E-Commerce brand experience",
            slug: "immersive-ecom",
            industry: "E-Commerce",
            client_type: "SMB",
            overview: "Driving an impressive 45% increase in conversion rates through rapid Headless architecture.",
            featured_image: "/images/mockups/case_study_2.png"
        },
        {
            id: "cs-3",
            title: "Next-gen analytics platform design",
            slug: "analytics-platform",
            industry: "SaaS",
            client_type: "Startup",
            overview: "Transforming dense data tables into beautiful, intuitive interactive graphs.",
            featured_image: "/images/mockups/hero_abstract.png"
        }
    ].filter(cs => {
        if (caseStudies.length > 0) return true // Should have returned filteredStudies up top if real data
        const matchInd = activeIndustry === 'All Industries' || cs.industry === activeIndustry
        const matchType = activeClientType === 'All Types' || cs.client_type === activeClientType
        return matchInd && matchType
    })

    return (
        <>
            {/* Filters */}
            <div className="flex flex-col gap-4 mb-12 items-center">

                {/* Industry Filter */}
                <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] p-1.5 flex shadow-sm border border-slate-100 dark:border-slate-800 relative z-20 max-w-full">
                    <div className="px-4 py-2.5 flex items-center gap-2 border-r border-slate-100 dark:border-slate-800 text-slate-400 shrink-0">
                        <Building2 className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Industry</span>
                    </div>
                    <div
                        ref={indRef}
                        onMouseDown={(e) => handleMouseDown(e, indRef)}
                        onMouseLeave={() => handleMouseLeaveOrUp(indRef)}
                        onMouseUp={() => handleMouseLeaveOrUp(indRef)}
                        onMouseMove={(e) => handleMouseMove(e, indRef)}
                        className="flex overflow-x-auto hide-scrollbar w-full min-w-0 cursor-grab active:cursor-grabbing ml-2"
                    >
                        {industries.length > 1 ? industries.map((ind, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveIndustry(ind as string)}
                                className={`px-4 sm:px-6 py-2.5 rounded-[1.2rem] text-sm font-bold transition-all whitespace-nowrap shrink-0 ${activeIndustry === ind
                                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                                    }`}
                            >
                                {ind}
                            </button>
                        )) : (
                            ['All Industries', 'SaaS', 'FinTech', 'E-Commerce'].map((ind, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveIndustry(ind)}
                                    className={`px-4 sm:px-6 py-2.5 rounded-[1.2rem] text-sm font-bold transition-all whitespace-nowrap shrink-0 ${activeIndustry === ind
                                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    {ind}
                                </button>
                            ))
                        )}
                    </div>
                </div>

                {/* Client Type Filter */}
                <div className="bg-white dark:bg-slate-900 rounded-[1.5rem] p-1.5 flex shadow-sm border border-slate-100 dark:border-slate-800 relative z-20 max-w-full">
                    <div className="px-4 py-2.5 flex items-center gap-2 border-r border-slate-100 dark:border-slate-800 text-slate-400 shrink-0">
                        <LayoutTemplate className="w-4 h-4" /> <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Type</span>
                    </div>
                    <div
                        ref={typeRef}
                        onMouseDown={(e) => handleMouseDown(e, typeRef)}
                        onMouseLeave={() => handleMouseLeaveOrUp(typeRef)}
                        onMouseUp={() => handleMouseLeaveOrUp(typeRef)}
                        onMouseMove={(e) => handleMouseMove(e, typeRef)}
                        className="flex overflow-x-auto hide-scrollbar w-full min-w-0 cursor-grab active:cursor-grabbing ml-2"
                    >
                        {clientTypes.length > 1 ? clientTypes.map((type, i) => (
                            <button
                                key={i}
                                onClick={() => setActiveClientType(type as string)}
                                className={`px-4 sm:px-6 py-2.5 rounded-[1.2rem] text-sm font-bold transition-all whitespace-nowrap shrink-0 ${activeClientType === type
                                    ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                                    }`}
                            >
                                {type}
                            </button>
                        )) : (
                            ['All Types', 'Startup', 'SMB', 'Enterprise'].map((type, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveClientType(type)}
                                    className={`px-4 sm:px-6 py-2.5 rounded-[1.2rem] text-sm font-bold transition-all whitespace-nowrap shrink-0 ${activeClientType === type
                                        ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    {type}
                                </button>
                            ))
                        )}
                    </div>
                </div>

            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
                {displayStudies.map((cs, i) => (
                    <Link key={cs.id} href={`/case-studies/${cs.slug}`} className="bg-white dark:bg-slate-900 rounded-[2rem] p-4 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden group relative flex flex-col transform hover:-translate-y-1 transition-all duration-300">
                        <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 rounded-[1.5rem] mb-6 overflow-hidden">
                            <Image
                                src={cs.featured_image || '/images/mockups/case_study_1.png'}
                                alt={cs.title}
                                fill
                                unoptimized
                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute top-4 left-4 z-10 flex gap-2">
                                <span className="bg-white/90 dark:bg-white text-indigo-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm backdrop-blur-md">
                                    {cs.industry}
                                </span>
                                <span className="bg-slate-900/90 dark:bg-slate-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm backdrop-blur-md">
                                    {cs.client_type}
                                </span>
                            </div>
                        </div>

                        <div className="px-2 pb-2 flex-grow flex flex-col">
                            <h3 className="font-heading text-xl md:text-[1.35rem] font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors leading-snug">
                                {cs.title}
                            </h3>
                            <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-6 flex-grow">
                                {cs.overview}
                            </p>

                            <div className="flex items-center text-sm font-bold text-indigo-600 dark:text-indigo-400 mt-auto pt-4 border-t border-slate-50 dark:border-slate-800/50">
                                Read Case Study <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                            </div>
                        </div>
                    </Link>
                ))}

                {displayStudies.length === 0 && (
                    <div className="col-span-full text-center py-20 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                        <p className="text-slate-500 font-medium">No case studies found matching that filter.</p>
                    </div>
                )}
            </div>
        </>
    )
}
