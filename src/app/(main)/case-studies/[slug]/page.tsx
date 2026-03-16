import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { createClient } from '@/lib/supabase/server'
import { ChevronLeft, ArrowRight, Quote } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()
    const { data: study } = await supabase
        .from('case_studies')
        .select('seo_title, seo_description, title, overview')
        .eq('slug', slug)
        .single()

    if (!study) return { title: 'Case Study Not Found' }

    return {
        title: study.seo_title || `${study.title} | Layoutory Case Study`,
        description: study.seo_description || study.overview || `Read the case study for ${study.title}`,
    }
}

export default async function CaseStudyDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()

    const { data: study } = await supabase
        .from('case_studies')
        .select('*')
        .eq('slug', slug)
        .single()

    // Dummy Fallback for structural design logic
    const cs = study || {
        id: "cs-null",
        title: "Scaling a FinTech dashboard for 10M+ users globally",
        slug: slug,
        industry: "FinTech",
        client_type: "Enterprise",
        featured_image: "/images/mockups/case_study_1.png",
        overview: "We modernized the core infrastructure and UI for a leading financial institution. The legacy system was struggling under the weight of exponential user growth.",
        challenge: "The primary challenge was technical debt holding back product iteration. The existing React single-page application suffered from 8+ second load times and severe memory leaks on low-end devices.",
        strategy: "We proposed a complete migration to a Headless architecture using Next.js 14 App Router, transitioning state management to server components to dramatically reduce the client-side JavaScript payload.",
        execution: "Over 12 weeks, our team completely rewrote the frontend architecture. We implemented strict TypeScript interfaces, built a custom Tailwind CSS design system, and integrated directly with their legacy REST APIs through dedicated BFF (Backend-For-Frontend) proxy routes.",
        results: [
            { metric: "+240%", description: "Core Web Vitals Improvement" },
            { metric: "< 1.2s", description: "Average Interaction to Next Paint" },
            { metric: "-45%", description: "Reduction in Support Tickets" }
        ],
        gallery: [
            "/images/mockups/case_study_2.png",
            "/images/mockups/case_study_3.png",
            "/images/mockups/case_study_4.png"
        ],
        testimonial_quote: "Layoutory didn't just rebuild our app; they fundamentally changed how our engineering team thinks about performance.",
        testimonial_name: "Sarah Jenkins",
        testimonial_role: "VP of Engineering, GlobalFin"
    }

    // If we strict match DB and there's no result, uncomment below:
    // if (!study) notFound()

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-0 -ml-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">

                {/* Back link */}
                <Link href="/case-studies" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-10 group">
                    <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Case Studies
                </Link>

                {/* Header content */}
                <div className="mb-12">
                    <div className="flex flex-wrap gap-2 mb-6">
                        <span className="bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest border border-indigo-100 dark:border-indigo-800/50">
                            {cs.industry}
                        </span>
                        <span className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest shadow-sm border border-slate-800 dark:border-slate-200">
                            {cs.client_type}
                        </span>
                    </div>

                    <h1 className="font-heading text-4xl lg:text-5xl lg:text-[4rem] font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.1]">
                        {cs.title}
                    </h1>

                    <p className="text-xl text-slate-600 dark:text-slate-400 font-medium leading-relaxed max-w-3xl">
                        {cs.overview}
                    </p>
                </div>

                {/* Hero Image */}
                <div className="relative aspect-[16/9] md:aspect-[21/9] bg-slate-200 dark:bg-slate-800 rounded-[2.5rem] overflow-hidden border border-slate-200/50 dark:border-slate-800 shadow-2xl shadow-slate-200/50 dark:shadow-none mb-16 md:mb-24">
                    <Image
                        src={cs.featured_image || '/images/mockups/case_study_1.png'}
                        alt={cs.title}
                        fill
                        unoptimized
                        className="object-cover"
                        priority
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-20">

                    {/* Left Col: The Narrative */}
                    <div className="lg:col-span-8 space-y-12 md:space-y-16">

                        {cs.challenge && (
                            <section>
                                <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-6">The Challenge</h2>
                                <div className="prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-400 max-w-none text-[17px] leading-relaxed font-medium">
                                    <p>{cs.challenge}</p>
                                </div>
                            </section>
                        )}

                        {cs.strategy && (
                            <section>
                                <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-6">Our Strategy</h2>
                                <div className="prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-400 max-w-none text-[17px] leading-relaxed font-medium bg-slate-100/50 dark:bg-slate-900/30 p-8 rounded-[2rem] border border-slate-100 dark:border-slate-800">
                                    <p>{cs.strategy}</p>
                                </div>
                            </section>
                        )}

                        {cs.execution && (
                            <section>
                                <h2 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-6">The Execution</h2>
                                <div className="prose prose-lg dark:prose-invert text-slate-600 dark:text-slate-400 max-w-none text-[17px] leading-relaxed font-medium">
                                    <p>{cs.execution}</p>
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Right Col: Extracurriculars (Results, Gallery layout) */}
                    <div className="lg:col-span-4 space-y-8">

                        {cs.results && cs.results.length > 0 && (
                            <div className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-600/20">
                                <h3 className="font-heading text-2xl font-bold text-white mb-8">Measurable Results</h3>
                                <div className="space-y-8">
                                    {cs.results.map((r: any, i: number) => (
                                        <div key={i}>
                                            <div className="font-heading text-4xl lg:text-5xl font-black mb-2">{r.metric}</div>
                                            <div className="text-indigo-100 font-medium text-[15px]">{r.description}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                </div>

                {/* Gallery Section */}
                {cs.gallery && cs.gallery.length > 0 && (
                    <div className="mb-24">
                        <h3 className="font-heading text-3xl font-bold text-slate-900 dark:text-white mb-10">Project Gallery</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                            {cs.gallery.map((src: string, i: number) => (
                                <div key={i} className={`relative aspect-[16/10] bg-slate-200 dark:bg-slate-800 rounded-[2rem] overflow-hidden border border-slate-200/50 dark:border-slate-800 ${i === 2 ? 'sm:col-span-2' : ''}`}>
                                    <Image src={src} alt={`Gallery Image ${i + 1}`} fill unoptimized className="object-cover" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Testimonial Section */}
                {cs.testimonial_quote && (
                    <div className="bg-slate-900 dark:bg-slate-900 rounded-[3rem] p-10 md:p-16 lg:p-20 text-center relative overflow-hidden mb-24 max-w-4xl mx-auto shadow-2xl">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-indigo-500/20 rounded-full blur-[100px] pointer-events-none" />
                        <div className="relative z-10 flex flex-col items-center">
                            <Quote className="w-12 h-12 text-indigo-400 mb-8 opacity-80" />
                            <h3 className="font-heading text-2xl md:text-3xl lg:text-4xl text-white font-bold leading-snug tracking-tight mb-10">
                                "{cs.testimonial_quote}"
                            </h3>
                            <div>
                                <div className="text-white font-bold text-lg mb-1">{cs.testimonial_name}</div>
                                <div className="text-indigo-300 font-medium text-[15px]">{cs.testimonial_role}</div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Bottom CTA Block */}
                <div className="text-center bg-white dark:bg-slate-900 rounded-[3rem] p-12 md:p-20 border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden">
                    <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 relative z-10 tracking-tight">
                        Start a similar project
                    </h2>
                    <p className="text-xl text-slate-500 font-medium mb-10 relative z-10">
                        Let's craft the perfect solution for your specific requirements.
                    </p>
                    <div className="relative z-10 flex justify-center">
                        <Button asChild size="lg" className="h-16 px-10 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl shadow-lg shadow-indigo-500/25 transition-all">
                            <Link href="/contact">Get in Touch <ArrowRight className="w-5 h-5 ml-2.5" /></Link>
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    )
}
