import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { ChevronLeft, ArrowRight, Clock, Twitter, Linkedin, Link as LinkIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { TableOfContents } from '@/components/blog/table-of-contents'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()
    const { data: post } = await supabase
        .from('blog_posts')
        .select('seo_title, seo_description, title, excerpt, featured_image')
        .eq('slug', slug)
        .single()

    if (!post) return { title: 'Post Not Found | Layoutory' }

    return {
        title: post.seo_title || `${post.title} | Layoutory Blog`,
        description: post.seo_description || post.excerpt,
        openGraph: {
            images: [post.featured_image || '/images/mockups/blog_customer.png'],
        }
    }
}

const formatDate = (isoStr: string) => {
    return new Date(isoStr).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric'
    })
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()

    const { data: rawPost, error: postError } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('slug', slug)
        .single()

    let post = rawPost

    if (post && post.author_id) {
        const { data: profile } = await supabase.from('profiles').select('display_name, avatar_url, role').eq('id', post.author_id).single()
        post.author = profile || { display_name: 'Agency Team', role: 'Author', avatar_url: 'https://i.pravatar.cc/150' }
    }

    if (!post) {
        return notFound()
    }

    // Related
    const { data: rawRelated } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('category', post?.category)
        .neq('slug', post?.slug)
        .limit(3)
        .order('published_at', { ascending: false })

    let related = rawRelated || []

    if (related.length > 0) {
        const authorIds = [...new Set(related.map((r: any) => r.author_id).filter(Boolean))]
        if (authorIds.length > 0) {
            const { data: profiles } = await supabase.from('profiles').select('id, display_name, avatar_url, role').in('id', authorIds)
            const profileMap = (profiles || []).reduce((acc: any, pr: any) => {
                acc[pr.id] = pr
                return acc
            }, {})
            related = related.map((r: any) => ({
                ...r,
                author: profileMap[r.author_id] || { display_name: 'Agency Team' }
            }))
        }
    }

    const relatedPosts = related?.length ? related : []

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* JSON-LD Script */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Article",
                        headline: post.title,
                        description: post.excerpt,
                        image: [post.featured_image || ''],
                        datePublished: post.published_at,
                        author: [{
                            "@type": "Person",
                            name: post.author?.display_name || 'Layoutory Team'
                        }]
                    })
                }}
            />

            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">

                {/* Back link */}
                <div className="flex justify-center mb-10">
                    <Link href="/blog" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors group">
                        <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Browse All Articles
                    </Link>
                </div>

                {/* Header content */}
                <div className="text-center mb-12">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase mb-8 border border-indigo-100 dark:border-indigo-800/50">
                        {post.category}
                    </span>

                    <h1 className="font-heading text-4xl md:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-slate-900 dark:text-white mb-10 leading-[1.1] max-w-4xl mx-auto px-4 md:px-0">
                        {post.title}
                    </h1>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
                        <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full overflow-hidden relative shadow-sm border border-slate-200 dark:border-slate-800">
                                <Image src={post.author?.avatar_url || 'https://i.pravatar.cc/150'} alt={post.author?.display_name || 'Author'} fill unoptimized className="object-cover" />
                            </div>
                            <div className="text-left">
                                <div className="text-[15px] font-bold text-slate-900 dark:text-white leading-tight mb-0.5">{post.author?.display_name}</div>
                                <div className="text-[13px] font-medium text-slate-500">{post.author?.role}</div>
                            </div>
                        </div>

                        <div className="flex items-center gap-6 text-[14px] font-medium text-slate-500 border-t sm:border-t-0 sm:border-l border-slate-200 dark:border-slate-800 pt-4 sm:pt-0 sm:pl-12">
                            <span className="flex items-center gap-2"><Clock className="w-4 h-4" /> {post.reading_time_minutes || 5} min read</span>
                            <span>{formatDate(post.published_at)}</span>
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="relative aspect-[16/9] bg-slate-200 dark:bg-slate-800 rounded-[2.5rem] overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-xl shadow-slate-200/50 dark:shadow-none mb-16 md:mb-20">
                    <Image
                        src={post.featured_image || '/images/mockups/blog_customer.png'}
                        alt={post.title}
                        fill
                        unoptimized
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Article Body */}
                <div className="flex flex-col lg:flex-row gap-12 xl:gap-16">
                    {/* Share Sticky Sidebar */}
                    <div className="hidden lg:block w-16 shrink-0 relative">
                        <div className="sticky top-32 flex flex-col gap-4">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center mb-2">Share</span>
                            <button className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-sm text-slate-500 hover:text-[#1DA1F2] hover:border-[#1DA1F2] transition-colors group">
                                <Twitter className="w-5 h-5 transition-transform group-hover:scale-110" />
                            </button>
                            <button className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-sm text-slate-500 hover:text-[#0A66C2] hover:border-[#0A66C2] transition-colors group">
                                <Linkedin className="w-5 h-5 transition-transform group-hover:scale-110" />
                            </button>
                            <button className="w-12 h-12 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center shadow-sm text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors group">
                                <LinkIcon className="w-5 h-5 transition-transform group-hover:scale-110" />
                            </button>
                        </div>
                    </div>

                    {/* Core Content */}
                    <div className="w-full flex-1 lg:max-w-[700px] xl:max-w-[800px] mx-auto min-w-0" id="article-content">
                        {/* Intro excerpt explicitly highlighted */}
                        <p className="text-xl md:text-2xl font-medium text-slate-700 dark:text-slate-300 leading-relaxed mb-12 py-8 border-y border-slate-200/60 dark:border-slate-800/60">
                            {post.excerpt}
                        </p>

                        {/* Main Rendered HTML */}
                        <div
                            className="prose prose-lg dark:prose-invert max-w-none text-[18px] leading-[1.8] font-medium text-slate-600 dark:text-slate-400
                     prose-headings:font-heading prose-headings:font-bold prose-headings:text-slate-900 dark:prose-headings:text-white
                     prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8
                     prose-h3:text-2xl prose-h3:mt-12 prose-h3:mb-6
                     prose-p:mb-8 text-justify
                     prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
                     prose-img:rounded-3xl prose-img:shadow-xl prose-img:border prose-img:border-slate-200 dark:prose-img:border-slate-800 prose-img:my-16
                     prose-blockquote:border-l-4 prose-blockquote:border-indigo-600 prose-blockquote:bg-indigo-50 dark:prose-blockquote:bg-indigo-900/20 prose-blockquote:p-8 prose-blockquote:rounded-r-2xl prose-blockquote:text-xl prose-blockquote:not-italic prose-blockquote:text-slate-800 dark:prose-blockquote:text-slate-200
                     "
                            dangerouslySetInnerHTML={{ __html: post.content }}
                        />

                        {/* Bottom Tags & Share (Mobile) */}
                        <div className="mt-20 pt-10 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-3">
                                <span className="text-sm font-bold text-slate-500 uppercase">Tags:</span>
                                <div className="flex gap-2">
                                    <span className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 px-4 py-2 rounded-xl text-sm font-bold">{post.category}</span>
                                </div>
                            </div>

                            <div className="flex lg:hidden items-center gap-3">
                                <span className="text-sm font-bold text-slate-500 uppercase">Share:</span>
                                <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500"><Twitter className="w-4 h-4" /></button>
                                <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500"><Linkedin className="w-4 h-4" /></button>
                                <button className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500"><LinkIcon className="w-4 h-4" /></button>
                            </div>
                        </div>

                        {/* Author Bio Card - DISABLED AS REQUESTED */}
                        {/* 
                        <div className="mt-20 bg-slate-900 dark:bg-slate-900 rounded-[3rem] p-10 md:p-14 text-center relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="w-24 h-24 rounded-full overflow-hidden relative shadow-lg border-4 border-slate-800 dark:border-slate-800 mb-6">
                                    <Image src={post.author.avatar_url || 'https://i.pravatar.cc/150'} alt={post.author.display_name} fill unoptimized className="object-cover" />
                                </div>
                                <h4 className="text-xl font-bold text-white mb-2">Written by {post.author.display_name}</h4>
                                <p className="text-indigo-300 font-medium mb-8 max-w-md mx-auto leading-relaxed">
                                    {post.author.role} focused on bridging the gap between high-end design requirements and robust engineering environments.
                                </p>
                                <Button variant="outline" className="rounded-full bg-white/10 hover:bg-white border-transparent hover:text-slate-900 text-white font-bold transition-all px-8">
                                    Follow on Twitter
                                </Button>
                            </div>
                        </div> 
                        */}

                    </div>

                    {/* Right Sticky Sidebar: TOC */}
                    <div className="hidden xl:block w-64 shrink-0 relative">
                        <TableOfContents />
                    </div>
                </div>

            </div>

            {/* Full bleed Related posts */}
            {relatedPosts.length > 0 && (
                <div className="mt-32 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-24">
                    <div className="max-w-7xl mx-auto px-6 lg:px-8">
                        <div className="flex items-center justify-between mb-12">
                            <h2 className="font-heading text-4xl font-extrabold text-slate-900 dark:text-white">Related Reading</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedPosts.map((rPost: any) => (
                                <Link key={rPost.id} href={`/blog/${rPost.slug}`} className="group relative">
                                    <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 rounded-[2rem] mb-6 overflow-hidden">
                                        <Image src={rPost.featured_image || '/images/mockups/blog_customer.png'} alt={rPost.title} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-700" />
                                        <div className="absolute top-4 left-4 z-10">
                                            <span className="bg-white/90 text-slate-900 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
                                                {rPost.category}
                                            </span>
                                        </div>
                                    </div>
                                    <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white leading-snug mb-3 group-hover:text-indigo-600 transition-colors line-clamp-2">
                                        {rPost.title}
                                    </h3>
                                    <p className="text-sm font-medium text-slate-400">
                                        {formatDate(rPost.published_at)} &bull; {rPost.reading_time_minutes} min read
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            )}

        </div>
    )
}
