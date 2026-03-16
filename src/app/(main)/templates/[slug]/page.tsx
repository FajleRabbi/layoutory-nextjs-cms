import { notFound, redirect } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { CheckCircle2, Download, Eye, ChevronLeft, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()
    const { data: template } = await supabase
        .from('templates')
        .select('name, description')
        .eq('slug', slug)
        .single()

    if (!template) {
        return { title: 'Template Not Found | Layoutory' }
    }

    return {
        title: `${template.name} - Next.js Template Kit | Layoutory`,
        description: template.description || `Download the ${template.name} template for your next project.`,
    }
}

export default async function TemplateDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()

    // 1. Fetch template
    const { data: template } = await supabase
        .from('templates')
        .select('*')
        .eq('slug', slug)
        .single()

    // 2. Mock fallback for local dev if DB empty
    const t = template || {
        id: "demo",
        name: "Nexus SaaS Dashboard",
        category: "SaaS",
        description: "A comprehensive SaaS starter kit featuring auth, billing, and full dashboard pages. Built for performance and rapid shipping. This template includes everything you need to launch a modern web application.",
        is_free: true,
        preview_image: "/images/mockups/template_mockup_1.png",
        screenshots: [
            "/images/mockups/template_mockup_2.png",
            "/images/mockups/catalog_1.jpg",
            "/images/mockups/catalog_3.png"
        ],
        whats_included: [
            "15+ Pre-built Pages & Layouts",
            "Authentication flows (Supabase)",
            "Dashboard with Chart.js integration",
            "Billing & Pricing Tables",
            "100% TypeScript & TailwindCSS",
            "Dark Mode fully supported"
        ],
        slug: slug
    }

    // If no DB result AND we don't want to fallback, we'd do:
    // if (!template) notFound()

    // Fetch related
    const { data: related } = await supabase
        .from('templates')
        .select('*')
        .eq('category', t.category)
        .neq('slug', t.slug)
        .limit(3)

    const relatedTemplates = related?.length ? related : []

    // Check Auth State
    const { data: { user } } = await supabase.auth.getUser()
    const isLoggedIn = !!user

    // Ensure image array for gallery
    const gallery = [
        t.preview_image || '/images/mockups/template_mockup_1.png',
        ...(t.screenshots || [])
    ].filter(Boolean)

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-0 -ml-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

                {/* Back link */}
                <Link href="/templates" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-10 group">
                    <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Library
                </Link>

                {/* Main Content Split */}
                <div className="flex flex-col lg:flex-row gap-12 xl:gap-16 mb-24">

                    {/* Left: Gallery */}
                    <div className="w-full lg:w-[60%] space-y-6">
                        <div className="relative aspect-[16/10] bg-slate-200 dark:bg-slate-800 rounded-[2rem] overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none">
                            <Image
                                src={gallery[0]}
                                alt={`${t.name} preview`}
                                fill
                                unoptimized
                                className="object-cover"
                                priority
                            />
                        </div>

                        {gallery.length > 1 && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                {gallery.slice(1).map((src: string, i: number) => (
                                    <div key={i} className="relative aspect-[4/3] bg-slate-200 dark:bg-slate-800 rounded-[1.5rem] overflow-hidden border border-slate-200/50 dark:border-slate-800">
                                        <Image
                                            src={src}
                                            alt={`Screenshot ${i + 1}`}
                                            fill
                                            unoptimized
                                            className="object-cover hover:scale-105 transition-transform duration-500 cursor-pointer"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Info & Download */}
                    <div className="w-full lg:w-[40%] flex flex-col pt-2 lg:pt-8">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold tracking-widest uppercase">
                                {t.category}
                            </span>
                            {t.is_free && (
                                <span className="inline-flex items-center px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-400 text-xs uppercase font-bold tracking-widest">
                                    Free Kit
                                </span>
                            )}
                        </div>

                        <h1 className="font-heading text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.1]">
                            {t.name}
                        </h1>

                        <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-10">
                            {t.description}
                        </p>

                        {/* Action Box */}
                        <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800 mb-10">
                            {isLoggedIn ? (
                                <form action={`/api/templates/${t.id}/download`} method="POST">
                                    <Button type="submit" size="lg" className="w-full h-14 text-[16px] font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all mb-4">
                                        <Download className="mr-2 h-5 w-5" /> Download Template
                                    </Button>
                                </form>
                            ) : (
                                <Button asChild size="lg" className="w-full h-14 text-[16px] font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all mb-4">
                                    <Link href={`/login?redirect_back=/templates/${t.slug}`}>
                                        <Download className="mr-2 h-5 w-5" /> Download Template
                                    </Link>
                                </Button>
                            )}

                            <Button asChild variant="outline" size="lg" className="w-full h-14 text-[16px] font-bold border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white rounded-xl">
                                <Link href={`${t.slug}/preview`}>
                                    <Eye className="mr-2 h-5 w-5" /> Live Preview
                                </Link>
                            </Button>
                            {!isLoggedIn && (
                                <p className="text-center text-sm font-medium text-slate-500 mt-6 flex justify-center items-center">
                                    You'll be asked to <Link href={`/login?redirect_back=/templates/${t.slug}`} className="text-indigo-600 underline underline-offset-2 ml-1">log in</Link> to download.
                                </p>
                            )}
                        </div>

                        {/* What's Included */}
                        {t.whats_included && t.whats_included.length > 0 && (
                            <div>
                                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-6">What's Included</h3>
                                <ul className="space-y-4">
                                    {t.whats_included.map((item: string, i: number) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                                            <span className="text-slate-700 dark:text-slate-300 font-medium pt-0.5">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>

                {/* Related Templates (if any from DB) */}
                {relatedTemplates.length > 0 && (
                    <div className="border-t border-slate-200 dark:border-slate-800 pt-20">
                        <div className="flex items-center justify-between mb-10">
                            <h2 className="font-heading text-3xl font-extrabold text-slate-900 dark:text-white">More {t.category} Kits</h2>
                            <Link href="/templates" className="font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group">
                                Browse All <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                        </div>
                        {/* Short grid for related */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedTemplates.map((relTemplate: any) => (
                                <div key={relTemplate.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-3 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 flex flex-col">
                                    <Link href={`/templates/${relTemplate.slug}`} className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-slate-100 dark:bg-slate-800 mb-4 block group">
                                        <Image src={relTemplate.preview_image || '/images/mockups/template_mockup_1.png'} alt={relTemplate.name} fill unoptimized className="object-cover group-hover:scale-105 transition-transform duration-500" />
                                    </Link>
                                    <div className="px-3 pb-3">
                                        <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white mb-1"><Link href={`/templates/${relTemplate.slug}`}>{relTemplate.name}</Link></h4>
                                        <p className="text-sm font-medium text-slate-500">{relTemplate.category}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}
