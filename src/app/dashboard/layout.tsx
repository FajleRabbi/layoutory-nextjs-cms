import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { LayoutDashboard, Download, MessageSquare, Settings, LogOut } from 'lucide-react'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        redirect('/login?redirect_back=/dashboard')
    }

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row pt-20">

            {/* Sidebar Nav */}
            <aside className="w-full md:w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 hidden md:flex md:flex-col fixed h-[calc(100vh-80px)] top-20 left-0 z-30">
                <div className="flex flex-col gap-2 p-6">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Menu</span>
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors">
                        <LayoutDashboard className="w-5 h-5" /> Overview
                    </Link>
                    <Link href="/dashboard/downloads" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors">
                        <Download className="w-5 h-5" /> My Downloads
                    </Link>
                    <Link href="/dashboard/requests" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors">
                        <MessageSquare className="w-5 h-5" /> Project Requests
                    </Link>
                </div>

                <div className="mt-auto flex flex-col gap-2 p-6 border-t border-slate-100 dark:border-slate-800">
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-indigo-600 dark:hover:text-indigo-400 font-semibold transition-colors">
                        <Settings className="w-5 h-5" /> Settings
                    </Link>
                    <form action="/auth/signout" method="post">
                        <button type="submit" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-semibold transition-colors">
                            <LogOut className="w-5 h-5" /> Log Out
                        </button>
                    </form>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 md:ml-64 p-6 lg:p-12 min-h-[calc(100vh-80px)]">
                {children}
            </main>
        </div>
    )
}
