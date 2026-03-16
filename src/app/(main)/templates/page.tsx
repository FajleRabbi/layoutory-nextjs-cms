import { createClient } from '@/lib/supabase/server'
import { TemplatesLibrary } from '@/components/sections/templates-library'

export const metadata = {
    title: "Templates Library | Layoutory",
    description: "Browse our premium selection of Next.js and Tailwind CSS templates designed for agencies, portfolios, SaaS, and more.",
}

export const revalidate = 60

export default async function TemplatesPage() {
    const supabase = await createClient()

    const { data: templates } = await supabase
        .from('templates')
        .select('*')
        .eq('status', 'published')
        .order('created_at', { ascending: false })

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        Premium <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Template Kits</span>
                    </h1>
                    <p className="text-xl font-medium text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Kickstart your next project with our professionally designed, meticulously engineered starter kits.
                    </p>
                </div>

                <TemplatesLibrary templates={templates || []} />
            </div>
        </div>
    )
}
