"use client"

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Clock, User2 } from 'lucide-react'

// Basic helper to format dates beautifully
const formatDate = (isoStr: string) => {
    return new Date(isoStr).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    })
}

export function BlogLibrary({ posts }: { posts: any[] }) {
    const [activeTab, setActiveTab] = useState('All Posts')

    // Categories list
    const categories = ['All Posts', ...Array.from(new Set(posts.map(p => p.category))).filter(Boolean)]

    // Filter 
    const filteredPosts = posts.filter(p => {
        if (activeTab === 'All Posts') return true
        return p.category === activeTab
    })

    // Destructure for layout: Featured post is the newest published post matching filter
    const featuredPost = filteredPosts[0]
    const gridPosts = filteredPosts.slice(1)

    return (
        <>
            {/* Category Filters */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-16 max-w-2xl mx-auto">
                {categories.map((cat, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveTab(cat as string)}
                        className={`px-5 py-2.5 rounded-[1.2rem] text-sm font-bold transition-all whitespace-nowrap border ${activeTab === cat
                                ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-500/20'
                                : 'bg-white dark:bg-slate-900 text-slate-500 hover:text-slate-900 dark:hover:text-white border-slate-200 dark:border-slate-800 hover:shadow-sm'
                            }`}
                    >
                        {cat as string}
                    </button>
                ))}
            </div>

            {!featuredPost && (
                <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                    <p className="text-slate-500 font-medium">No posts published yet.</p>
                </div>
            )}

            {/* Featured Top Post */}
            {featuredPost && (
                <div className="mb-20">
                    <Link href={`/blog/${featuredPost.slug}`} className="group bg-white dark:bg-slate-900 rounded-[2.5rem] p-4 lg:p-6 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center transition-transform hover:-translate-y-2 duration-300">
                        <div className="w-full lg:w-3/5">
                            <div className="relative aspect-[16/9] lg:aspect-[4/3] bg-slate-100 dark:bg-slate-800 rounded-[2rem] overflow-hidden">
                                <Image
                                    src={featuredPost.featured_image || '/images/mockups/blog_customer.png'}
                                    alt={featuredPost.title}
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    priority
                                />
                            </div>
                        </div>
                        <div className="w-full lg:w-2/5 flex flex-col justify-center px-4 lg:pr-8 pb-8 lg:pb-0">
                            <span className="inline-flex max-w-max items-center px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase mb-6">
                                {featuredPost.category}
                            </span>

                            <h2 className="font-heading text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white mb-6 group-hover:text-indigo-600 transition-colors leading-[1.15]">
                                {featuredPost.title}
                            </h2>

                            <p className="text-lg text-slate-500 dark:text-slate-400 font-medium leading-relaxed mb-8 line-clamp-3">
                                {featuredPost.excerpt}
                            </p>

                            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-6 mt-auto">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full overflow-hidden relative bg-slate-200 dark:bg-slate-800">
                                        <Image
                                            src={featuredPost.author?.avatar_url || 'https://i.pravatar.cc/150'}
                                            alt={featuredPost.author?.display_name || 'Author'}
                                            fill unoptimized className="object-cover"
                                        />
                                    </div>
                                    <div>
                                        <p className="text-[14px] font-bold text-slate-900 dark:text-white leading-tight mb-0.5">{featuredPost.author?.display_name || "Admin"}</p>
                                        <p className="text-[12px] text-slate-500 font-medium">{formatDate(featuredPost.published_at)}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5 text-slate-400 font-medium text-xs">
                                    <Clock className="w-4 h-4" /> {featuredPost.reading_time_minutes} min read
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            )}

            {/* Grid Posts */}
            {gridPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20">
                    {gridPosts.map((post, i) => (
                        <Link key={post.id} href={`/blog/${post.slug}`} className="bg-white dark:bg-slate-900 rounded-[2rem] p-3 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 flex flex-col group transition-transform hover:-translate-y-1 duration-300">
                            <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 rounded-[1.5rem] mb-6 overflow-hidden">
                                <Image
                                    src={post.featured_image || '/images/mockups/blog_customer.png'}
                                    alt={post.title}
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 z-10">
                                    <span className="bg-white/90 dark:bg-slate-900/90 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm backdrop-blur-md border border-slate-200/50 dark:border-slate-700">
                                        {post.category}
                                    </span>
                                </div>
                            </div>

                            <div className="px-3 pb-4 flex flex-col flex-grow">
                                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white leading-snug mb-4 group-hover:text-indigo-600 transition-colors line-clamp-3">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-slate-500 font-medium line-clamp-2 mb-8">
                                    {post.excerpt}
                                </p>

                                <div className="mt-auto flex items-center justify-between border-t border-slate-50 dark:border-slate-800/50 pt-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 relative">
                                            <Image src={post.author?.avatar_url || 'https://i.pravatar.cc/150'} alt="Author" fill unoptimized className="object-cover" />
                                        </div>
                                        <span className="text-[13px] font-bold text-slate-900 dark:text-white">{post.author?.display_name || "Admin"}</span>
                                    </div>
                                    <span className="text-[12px] text-slate-400 font-semibold">{formatDate(post.published_at)}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </>
    )
}
