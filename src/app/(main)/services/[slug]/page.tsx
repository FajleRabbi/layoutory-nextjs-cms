import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { ArrowRight, CheckCircle2, ChevronLeft, Calendar, Layout, PenTool, Zap, Code, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()
    const { data: service } = await supabase
        .from('services')
        .select('title, short_description')
        .eq('slug', slug)
        .single()

    if (!service) {
        return { title: 'Service Not Found | Layoutory' }
    }

    return {
        title: `${service.title} | Layoutory`,
        description: service.short_description || `Learn more about our ${service.title} capabilities.`,
    }
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params
    const supabase = await createClient()

    const { data: service } = await supabase
        .from('services')
        .select('*')
        .eq('slug', slug)
        .single()

    // Mock fallback for presentation
    const s = service || {
        id: "srv-null",
        title: "Enterprise Web Development",
        slug: slug,
        icon: "Code",
        overview: "We construct robust design systems and scalable interfaces tailored for rapid growth. Our engineering approach leverages modern React capabilities via Next.js 14 to provide instantaneous data fetching, rigorous type safety through TypeScript, and stunning visual consistency with TailwindCSS.",
        deliverables: ["Next.js App Router Architecture", "100% Type-Safe APIs", "PostgreSQL Database Design", "Advanced Framer Motion Animations"],
        process_steps: [
            { step: "01", title: "Discovery & Arch", description: "Mapping out data flows and component hierarchy." },
            { step: "02", title: "Prototyping", description: "High fidelity mockups and interactive flows." },
            { step: "03", title: "Engineering", description: "Writing scalable and strictly typed code." },
            { step: "04", title: "QA & Launch", description: "Rigorous testing and Vercel deployment." }
        ]
    }

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'Zap': return <Zap className="w-8 h-8" />
            case 'Code': return <Code className="w-8 h-8" />
            case 'Layout': return <Layout className="w-8 h-8" />
            case 'PenTool': return <PenTool className="w-8 h-8" />
            default: return <ShieldCheck className="w-8 h-8" />
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* JSON-LD Script */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "Service",
                        name: s.title,
                        description: s.short_description || s.overview,
                        provider: {
                            "@type": "Organization",
                            name: "Layoutory"
                        },
                        hasOfferCatalog: {
                            "@type": "OfferCatalog",
                            name: "Service Deliverables",
                            itemListElement: (s.deliverables || []).map((item: string, index: number) => ({
                                "@type": "Offer",
                                itemOffered: {
                                    "@type": "Service",
                                    name: item
                                }
                            }))
                        }
                    })
                }}
            />

            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-0 -ml-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10">

                {/* Back link */}
                <Link href="/services" className="inline-flex items-center text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors mb-12 group">
                    <ChevronLeft className="w-4 h-4 mr-1 group-hover:-translate-x-1 transition-transform" /> Back to Services
                </Link>

                {/* Header content */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 md:p-14 lg:p-16 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px]"></div>

                    <div className="relative z-10">
                        <div className="w-20 h-20 rounded-3xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-10 border border-indigo-100 dark:border-indigo-800/50 shadow-sm shadow-indigo-600/10">
                            {getIcon(s.icon || "Code")}
                        </div>

                        <h1 className="font-heading text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 leading-[1.15]">
                            {s.title}
                        </h1>

                        <div className="prose prose-lg dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                            {s.overview}
                        </div>
                    </div>
                </div>

                {/* Deliverables & Process Split Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">

                    {/* Deliverables Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-10 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <span className="text-xs font-black tracking-widest text-indigo-500 uppercase mb-4 block">Included</span>
                        <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-8">Deliverables</h3>
                        <ul className="space-y-4">
                            {s.deliverables?.map((item: string, j: number) => (
                                <li key={j} className="flex items-start gap-4">
                                    <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center shrink-0 mt-0.5">
                                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                                    </div>
                                    <div>
                                        <span className="text-base font-bold text-slate-900 dark:text-white">{item}</span>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Process Card */}
                    <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-10 border border-slate-100 dark:border-slate-800 shadow-sm">
                        <span className="text-xs font-black tracking-widest text-indigo-500 uppercase mb-4 block">Proven Flow</span>
                        <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-8">Process Steps</h3>

                        <div className="space-y-6">
                            {s.process_steps?.map((p: any, j: number) => (
                                <div key={j} className="relative pl-8 border-l-2 border-slate-100 dark:border-slate-800 pb-2 last:border-0 last:pb-0">
                                    <div className="absolute -left-[5px] top-1 w-[8px] h-[8px] rounded-full bg-indigo-500 border-2 border-white dark:border-slate-900" />
                                    <h4 className="text-sm font-bold text-indigo-600 dark:text-indigo-400 mb-1 leading-none">{p.step} - {p.title}</h4>
                                    <p className="text-sm font-medium text-slate-500">{p.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

                {/* Bottom CTA Card */}
                <div className="bg-indigo-600 rounded-[2rem] p-10 md:p-14 text-center border border-indigo-500 shadow-xl shadow-indigo-600/20 relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-6">
                            Ready to start your {s.title.toLowerCase()} project?
                        </h2>
                        <p className="text-indigo-100 text-lg font-medium mb-10 max-w-xl mx-auto">
                            Contact us today and we'll reply within 24 hours to schedule a deep-dive strategy session.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button asChild size="lg" className="h-14 px-10 text-lg font-bold bg-white text-indigo-600 hover:bg-slate-50 rounded-xl">
                                <Link href="/contact">Get a Quote <ArrowRight className="w-5 h-5 ml-2" /></Link>
                            </Button>
                        </div>
                    </div>

                    {/* Soft decorative background shapes */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] pointer-events-none" />
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 rounded-full blur-[80px] pointer-events-none" />
                </div>

            </div>
        </div>
    )
}
