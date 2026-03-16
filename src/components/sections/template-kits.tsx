"use client"

import { useState, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Layout, MonitorSmartphone, PenTool, Code, Building, Eye, ChevronLeft, ChevronRight } from 'lucide-react'

const TABS = [
    { id: 'All Kits', icon: Layout },
    { id: 'SaaS', icon: MonitorSmartphone },
    { id: 'Portfolio', icon: PenTool },
    { id: 'Agency', icon: Building },
    { id: 'E-Commerce', icon: Code },
    { id: 'Web3', icon: Code },
]

export function TemplateKits({ templates, heading, subtext }: { templates: any[], heading?: string, subtext?: string }) {
    const [activeTab, setActiveTab] = useState('All Kits')

    // Filter templates based on active tab
    const filteredTemplates = templates.filter(template => {
        if (activeTab === 'All Kits') return true
        // Basic category matching
        if (activeTab === 'SaaS' && template.category.toLowerCase().includes('saas')) return true
        if (activeTab === 'Portfolio' && template.category.toLowerCase().includes('portfolio')) return true
        if (activeTab === 'Agency' && template.category.toLowerCase().includes('agency')) return true
        if (activeTab === 'E-Commerce' && template.category.toLowerCase().includes('ecommerce')) return true
        if (activeTab === 'Web3' && template.category.toLowerCase().includes('web3')) return true
        return false
    })

    return (
        <section className="relative z-10 w-full py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800">
            <div className="max-w-6xl mx-auto px-6 lg:px-8">
                <div className="text-center mb-12">
                    <span className="text-indigo-600 font-bold text-[13px] tracking-wide mb-4 inline-block uppercase">Top-Notch Features</span>
                    <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        {heading || <>Get Unlimited Benefits When<br />Creating Websites with Layoutory</>}
                    </h2>
                    <p className="text-[17px] text-slate-500 max-w-2xl mx-auto font-medium leading-relaxed">
                        {subtext || "Our kits leverage advanced layouts to automate repetitive UI tasks, freeing up your team to focus on high-value development work."}
                    </p>
                </div>

                {/* Navigation Bar Header */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-2 md:px-4 md:py-2 flex flex-wrap md:flex-nowrap justify-between gap-1 shadow-sm border border-slate-100 dark:border-slate-800 mb-12 overflow-x-auto hide-scrollbar">
                    {TABS.map((tab, i) => (
                        <button
                            key={i}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex-1 min-w-[120px] flex flex-col items-center justify-center py-4 px-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all relative ${activeTab === tab.id ? '' : ''}`}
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
                    {filteredTemplates.slice(0, 6).map((template, index) => {
                        // Generate a carousel of 4 images for each card
                        const galleryImages = [
                            template.preview_image && !template.preview_image.includes("picsum") ? template.preview_image : '/images/mockups/template_mockup_1.png',
                            '/images/mockups/template_mockup_2.png',
                            '/images/mockups/catalog_1.jpg',
                            '/images/mockups/catalog_3.png'
                        ]

                        return (
                            <div key={template.id} className="bg-white dark:bg-slate-900 rounded-[1.5rem] p-4 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden group relative flex flex-col transform hover:-translate-y-1 transition-all duration-300">

                                {/* Image Carousel */}
                                <div className="relative aspect-[16/10] overflow-hidden rounded-[1rem] mb-6 bg-slate-50 dark:bg-slate-800 group/slider">
                                    <div className="flex w-full h-full overflow-x-auto snap-x snap-mandatory hide-scrollbar scroll-smooth">
                                        {galleryImages.map((imgSrc, imgIndex) => (
                                            <div key={imgIndex} className="w-full h-full flex-shrink-0 snap-center relative">
                                                <Image src={imgSrc} alt={`${template.name} preview ${imgIndex + 1}`} fill unoptimized className="object-cover" />
                                            </div>
                                        ))}
                                    </div>

                                    {/* Carousel Hint/Overlay (Only shown on hover) */}
                                    <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2 opacity-0 group-hover/slider:opacity-100 transition-opacity z-10">
                                        <div className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-wider uppercase border border-white/10 flex items-center gap-1">
                                            <ChevronLeft className="w-3 h-3" /> Scroll <ChevronRight className="w-3 h-3" />
                                        </div>
                                    </div>
                                </div>

                                <div className="px-2 pb-2 flex-grow flex flex-col">
                                    <div className="flex mb-3">
                                        <span className="inline-flex items-center px-3 py-1 rounded-md bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 text-[11px] font-bold tracking-wide">
                                            {template.category || 'Fundamentals'}
                                        </span>
                                    </div>
                                    <h3 className="font-heading text-[1.2rem] font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 transition-colors">
                                        {template.name}
                                    </h3>
                                    <p className="text-[15px] text-slate-500 font-medium leading-relaxed mb-6 flex-grow">
                                        {template.description || "This beginner's kit will teach you the fundamentals of high-end web design and engineering."}
                                    </p>

                                    {/* Action Buttons */}
                                    <div className="flex items-center gap-3 mt-auto pt-4 border-t border-slate-100 dark:border-slate-800/50">
                                        <Link href={`/templates/${template.slug}`} className="flex-1 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 py-2.5 rounded-xl text-sm font-semibold text-center transition-colors shadow-sm">
                                            View Details
                                        </Link>
                                        <Link href={`/templates/${template.slug}/preview`} className="flex-1 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/40 py-2.5 rounded-xl text-sm font-semibold text-center transition-colors flex items-center justify-center gap-2">
                                            <Eye className="w-4 h-4" /> Live Preview
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    })}

                    {filteredTemplates.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-slate-500 font-medium">No templates found for this category yet.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    )
}
