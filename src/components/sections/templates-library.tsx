"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Layout, MonitorSmartphone, PenTool, Code, Building, Eye, ChevronLeft, ChevronRight, Download } from 'lucide-react'

// You might want to pull this dynamically in a real app
const TABS = [
    { id: 'All Kits', icon: Layout },
    { id: 'SaaS', icon: MonitorSmartphone },
    { id: 'Portfolio', icon: PenTool },
    { id: 'Agency', icon: Building },
    { id: 'E-Commerce', icon: Code },
    { id: 'Web3', icon: Code },
]

export function TemplatesLibrary({ templates }: { templates: any[] }) {
    const [activeTab, setActiveTab] = useState('All Kits')

    // Filter templates based on active tab
    const filteredTemplates = templates.filter(template => {
        if (activeTab === 'All Kits') return true

        // Safer matching
        const cat = template.category?.toLowerCase() || ''
        if (activeTab === 'SaaS' && cat.includes('saas')) return true
        if (activeTab === 'Portfolio' && cat.includes('portfolio')) return true
        if (activeTab === 'Agency' && cat.includes('agency')) return true
        if (activeTab === 'E-Commerce' && cat.includes('ecommerce')) return true
        if (activeTab === 'Web3' && cat.includes('web3')) return true

        return false
    })

    // If DB is empty, use some dummy templates for preview, otherwise use real.
    const displayTemplates = filteredTemplates.length > 0 ? filteredTemplates : [
        {
            id: "demo-1",
            name: "Nexus SaaS Dashboard",
            slug: "nexus-saas-dashboard",
            category: "SaaS",
            description: "A comprehensive SaaS starter kit featuring auth, billing, and full dashboard pages.",
            is_free: true,
            preview_image: "/images/mockups/template_mockup_1.png"
        },
        {
            id: "demo-2",
            name: "Auric Agency Portfolio",
            slug: "auric-agency-portfolio",
            category: "Agency",
            description: "High-end agency template showcasing bold typography and smooth Framer Motion interactions.",
            is_free: true,
            preview_image: "/images/mockups/catalog_1.jpg"
        },
        {
            id: "demo-3",
            name: "Minimalist Maker",
            slug: "minimalist-maker",
            category: "Portfolio",
            description: "The perfect minimalist portfolio for developers and designers to showcase their work.",
            is_free: true,
            preview_image: "/images/mockups/template_mockup_2.png"
        }
    ]

    return (
        <>
            {/* Navigation Bar Header */}
            <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-2 md:px-4 md:py-2 flex flex-wrap md:flex-nowrap justify-between gap-1 shadow-sm border border-slate-100 dark:border-slate-800 mb-12 overflow-x-auto hide-scrollbar">
                {TABS.map((tab, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 min-w-[120px] flex flex-col items-center justify-center py-4 px-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-[1.5rem] transition-all relative ${activeTab === tab.id ? '' : ''}`}
                    >
                        <tab.icon className={`w-6 h-6 mb-2 transition-colors ${activeTab === tab.id ? 'text-indigo-600 dark:text-indigo-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        <span className={`text-[13px] font-bold transition-colors whitespace-nowrap ${activeTab === tab.id ? 'text-slate-900 dark:text-white' : 'text-slate-500'}`}>{tab.id}</span>
                        {activeTab === tab.id && (
                            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-0.5 bg-indigo-600 dark:bg-indigo-500 rounded-t-full"></div>
                        )}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayTemplates.map((template, index) => {
                    // Generate an array of gallery images
                    const galleryImages = [
                        template.preview_image || '/images/mockups/template_mockup_1.png',
                        template.screenshots?.[0] || '/images/mockups/template_mockup_2.png',
                        template.screenshots?.[1] || '/images/mockups/catalog_1.jpg',
                        template.screenshots?.[2] || '/images/mockups/catalog_3.png'
                    ]

                    return (
                        <div key={template.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-4 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden group relative flex flex-col transform hover:-translate-y-1 transition-all duration-300">

                            {/* Image Carousel */}
                            <Link href={`/templates/${template.slug}`} className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] mb-6 bg-slate-50 dark:bg-slate-800 group/slider block">
                                <div className="flex w-full h-full overflow-x-auto snap-x snap-mandatory hide-scrollbar scroll-smooth">
                                    {galleryImages.map((imgSrc, imgIndex) => (
                                        <div key={imgIndex} className="w-full h-full flex-shrink-0 snap-center relative">
                                            <Image
                                                src={imgSrc.includes('picsum') ? '/images/mockups/template_mockup_1.png' : imgSrc}
                                                alt={`${template.name} preview ${imgIndex + 1}`}
                                                fill
                                                unoptimized
                                                className="object-cover"
                                            />
                                        </div>
                                    ))}
                                </div>

                                {/* Carousel Hint/Overlay (Only shown on hover) */}
                                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 opacity-0 group-hover/slider:opacity-100 transition-opacity z-10 pointer-events-none">
                                    <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-wider uppercase border border-white/10 flex items-center gap-1">
                                        <ChevronLeft className="w-3 h-3" /> Scroll <ChevronRight className="w-3 h-3" />
                                    </div>
                                </div>
                            </Link>

                            <div className="px-2 pb-2 flex-grow flex flex-col">
                                <div className="flex mb-3 items-center justify-between">
                                    <span className="inline-flex items-center px-3 py-1 rounded-md bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-[11px] font-bold tracking-wide">
                                        {template.category || 'Fundamentals'}
                                    </span>
                                    {template.is_free && (
                                        <span className="inline-flex items-center px-2 py-0.5 rounded border border-emerald-500/20 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-[10px] uppercase font-bold tracking-wider">
                                            Free
                                        </span>
                                    )}
                                </div>

                                <h3 className="font-heading text-[1.25rem] font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 transition-colors">
                                    <Link href={`/templates/${template.slug}`}>
                                        {template.name}
                                    </Link>
                                </h3>

                                <p className="text-[14px] text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8 flex-grow">
                                    {template.description || "Premium template kit crafted for maximum performance and scalable design components."}
                                </p>

                                {/* Action Buttons */}
                                <div className="flex items-center gap-3 mt-auto">
                                    <Link href={`/templates/${template.slug}`} className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 py-3 rounded-xl text-[14px] font-bold text-center transition-colors shadow-sm flex items-center justify-center gap-2">
                                        View Kit
                                    </Link>
                                    <Link href={`/login?redirect_back=/templates/${template.slug}`} className="flex-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 py-3 rounded-xl text-[14px] font-bold text-center transition-colors flex items-center justify-center gap-2">
                                        <Download className="w-4 h-4" /> Download
                                    </Link>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}
