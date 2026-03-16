import { createClient } from '@/lib/supabase/server'
import { MessageSquare, Calendar, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata = {
    title: "Project Requests | Layoutory",
}

export default async function RequestsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    const { data: requests } = await supabase
        .from('contacts')
        .select('*')
        .eq('user_id', user?.id)
        .order('created_at', { ascending: false })

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'new': return 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400'
            case 'in_review': return 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400'
            case 'responded': return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
            default: return 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
        }
    }

    const formatStatus = (status: string) => {
        return status.replace('_', ' ')
    }

    return (
        <div className="max-w-4xl mx-auto pt-6">
            <div className="mb-12">
                <h1 className="font-heading text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                    Project Inquiries
                </h1>
                <p className="text-xl font-medium text-slate-500">
                    Track the status of your services quotes and messages.
                </p>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden">

                {requests && requests.length > 0 ? (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800">
                        {requests.map((r: any) => (
                            <div key={r.id} className="p-8 hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-4">
                                    <div className="flex items-center gap-4">
                                        <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-[11px] font-black tracking-widest uppercase ${getStatusColor(r.status || 'new')}`}>
                                            {formatStatus(r.status || 'new')}
                                        </span>
                                        <span className="flex items-center text-sm font-bold text-slate-400">
                                            <Calendar className="w-4 h-4 mr-2" />
                                            {new Date(r.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <div className="text-sm font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-xl">
                                        {r.service_interest}
                                    </div>
                                </div>

                                <div className="bg-slate-50 dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 mt-6">
                                    <p className="text-[15px] font-medium text-slate-600 dark:text-slate-400 leading-relaxed italic">
                                        "{r.message}"
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-32 flex flex-col items-center justify-center text-center px-6">
                        <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-8">
                            <MessageSquare className="w-10 h-10 text-slate-400" />
                        </div>
                        <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">No Requests Yet</h3>
                        <p className="text-slate-500 font-medium mb-10 max-w-sm">
                            You haven't submitted any service inquiries. Visit our contact page to get a quote for your next project.
                        </p>
                        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-14 px-10 text-[16px] font-bold shadow-lg shadow-indigo-500/25">
                            <Link href="/contact">Start a Project <ChevronRight className="w-5 h-5 ml-2" /></Link>
                        </Button>
                    </div>
                )}

            </div>
        </div>
    )
}
