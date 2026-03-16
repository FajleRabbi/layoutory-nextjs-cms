import { createClient } from '@/lib/supabase/server'
import { CaseStudiesLibrary } from '@/components/sections/case-studies-library'

export const metadata = {
    title: "Case Studies | Layoutory",
    description: "Browse our proven track record of successful projects across varying industries.",
}

export const revalidate = 60

export default async function CaseStudiesPage() {
    const supabase = await createClient()

    const { data: caseStudies } = await supabase
        .from('case_studies')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false })

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-indigo-600 font-bold text-[13px] tracking-wide mb-4 inline-block uppercase">Our Work</span>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        Proven <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Case Studies</span>
                    </h1>
                    <p className="text-xl font-medium text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        See how we've helped startups and enterprise businesses achieve measurable results.
                    </p>
                </div>

                <CaseStudiesLibrary caseStudies={caseStudies || []} />
            </div>
        </div>
    )
}
