import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, Layout, Zap, Calendar, Settings } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata = {
    title: "Our Services | Layoutory",
    description: "Explore our specialized web design, development, and optimization services.",
}

export const revalidate = 60

export default async function ServicesPage() {
    const supabase = await createClient()

    const { data: services } = await supabase
        .from('services')
        .select('*')
        .eq('status', 'published')
        .order('order_index', { ascending: true })

    // Dummy fallback if db is empty
    const displayServices = services?.length ? services : [
        {
            id: "srv-1",
            title: "UI/UX Design Strategy",
            slug: "ui-ux-design",
            icon: "Layout",
            short_description: "Research-driven design systems mapped for user retention and conversion.",
            overview: "We construct robust design systems and scalable interfaces...",
            deliverables: ["Wireframes & Prototyping", "Design Systems", "Usability Testing", "High-Fidelity Mockups"]
        },
        {
            id: "srv-2",
            title: "Full-Stack Development",
            slug: "full-stack-development",
            icon: "Code",
            short_description: "Scalable Next.js and React applications built for enterprise performance.",
            overview: "Harnessing the power of modern frameworks...",
            deliverables: ["Next.js App Router Setup", "API Integration", "Database Architecture", "Performance Optimization"]
        },
        {
            id: "srv-3",
            title: "Migration & Refactoring",
            slug: "migration-refactoring",
            icon: "Zap",
            short_description: "Upgrading legacy codebases into modern, typed, and scalable environments.",
            overview: "Move from sluggish WordPress or old React versions...",
            deliverables: ["Code Audits", "TypeScript Migration", "Tailwind CSS Conversion", "SEO Retention Plans"]
        }
    ]

    const getIcon = (iconName: string) => {
        switch (iconName) {
            case 'Zap': return <Zap className="w-6 h-6" />
            case 'Calendar': return <Calendar className="w-6 h-6" />
            case 'Settings': return <Settings className="w-6 h-6" />
            case 'Code': return <Zap className="w-6 h-6" /> // fallback
            default: return <Layout className="w-6 h-6" />
        }
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-0 -ml-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-20">
                    <span className="text-indigo-600 font-bold text-[13px] tracking-wide mb-4 inline-block uppercase">Expert Solutions</span>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        Digital Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Services</span>
                    </h1>
                    <p className="text-xl font-medium text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        From architecture to deployment, we build scalable software solutions that drive measurable business outcomes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {displayServices.map((service, i) => (
                        <div key={service.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 relative z-10 flex flex-col group transition-transform hover:-translate-y-2 duration-300">

                            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-8 border border-indigo-100 dark:border-indigo-800/50 group-hover:scale-110 transition-transform">
                                {getIcon(service.icon)}
                            </div>

                            <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">
                                {service.title}
                            </h2>

                            <p className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed mb-8 flex-grow">
                                {service.short_description}
                            </p>

                            {/* Deliverables snippet */}
                            <div className="mb-8">
                                <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4">Key Deliverables</h4>
                                <ul className="space-y-3">
                                    {service.deliverables?.slice(0, 3).map((item: string, j: number) => (
                                        <li key={j} className="flex items-start gap-2.5">
                                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                                            <span className="text-[14px] font-semibold text-slate-700 dark:text-slate-300 leading-snug">{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 mt-auto flex items-center gap-3">
                                <Button asChild className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/30 rounded-xl">
                                    <Link href="/contact">Get a Quote</Link>
                                </Button>
                                <Button asChild variant="outline" className="flex-1 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl bg-transparent">
                                    <Link href={`/services/${service.slug}`}>Learn More <ArrowRight className="w-4 h-4 ml-2" /></Link>
                                </Button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
