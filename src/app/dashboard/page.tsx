import { createClient } from '@/lib/supabase/server'
import { Download, MessageSquare, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export const metadata = {
    title: "Dashboard Overview | Layoutory",
}

export default async function DashboardPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()
    const dName = user?.user_metadata?.display_name || user?.email?.split('@')[0] || "User"

    // Fetch quick stats
    const { count: downloadsCount } = await supabase
        .from('downloads')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user?.id)

    const { count: requestsCount } = await supabase
        .from('contacts')
        .select('*', { count: 'exact', head: true })
        .eq('user_id', user?.id)

    return (
        <div className="max-w-5xl mx-auto pt-6">

            {/* Welcome Banner */}
            <div className="bg-indigo-600 rounded-[2rem] p-10 md:p-14 text-white shadow-xl shadow-indigo-600/20 relative overflow-hidden mb-12">
                <div className="relative z-10">
                    <h1 className="font-heading text-3xl md:text-5xl font-extrabold mb-4">
                        Welcome back, {dName}!
                    </h1>
                    <p className="text-indigo-100 text-lg font-medium max-w-xl">
                        Access your downloaded templates, manage your project inquiries, and update your settings here.
                    </p>
                </div>
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px] pointer-events-none" />
            </div>

            {/* Quick Stats Grid */}
            <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-6">Overview</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <div className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-2">Total Downloads</div>
                        <div className="font-heading text-4xl font-extrabold text-slate-900 dark:text-white">
                            {downloadsCount || 0}
                        </div>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                        <Download className="w-8 h-8" />
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                    <div>
                        <div className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-2">Project Requests</div>
                        <div className="font-heading text-4xl font-extrabold text-slate-900 dark:text-white">
                            {requestsCount || 0}
                        </div>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                        <MessageSquare className="w-8 h-8" />
                    </div>
                </div>
            </div>

            {/* Action Links */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link href="/dashboard/downloads" className="group bg-slate-900 dark:bg-white rounded-[2rem] p-8  flex flex-col border border-slate-800 dark:border-slate-200 transition-transform hover:-translate-y-1">
                    <h4 className="font-heading text-2xl font-bold text-white dark:text-slate-900 mb-2">Recent Downloads</h4>
                    <p className="text-slate-400 dark:text-slate-500 font-medium mb-6 flex-grow">Access the templates you've secured for free.</p>
                    <div className="text-indigo-400 dark:text-indigo-600 font-bold flex items-center mt-auto">
                        View History <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                </Link>
                <Link href="/dashboard/requests" className="group bg-white dark:bg-slate-900 rounded-[2rem] p-8 flex flex-col border border-slate-100 dark:border-slate-800 transition-transform hover:-translate-y-1 shadow-sm">
                    <h4 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-2">Project Inquiries</h4>
                    <p className="text-slate-500 font-medium mb-6 flex-grow">Check the status of your services quote requests.</p>
                    <div className="text-indigo-600 dark:text-indigo-400 font-bold flex items-center mt-auto">
                        Check Status <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                    </div>
                </Link>
            </div>

        </div>
    )
}
