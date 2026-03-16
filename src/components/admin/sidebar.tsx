"use client"

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, FileText, Briefcase, Folders, Package, Image as ImageIcon, MessageSquare, Users, LogOut, Settings } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

export function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()
    const supabase = createClient()

    const handleLogout = async () => {
        await supabase.auth.signOut()
        router.push('/login')
        router.refresh()
    }

    const navItems = [
        { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
        { name: 'Pages', href: '/admin/pages', icon: FileText },
        { name: 'Blog Posts', href: '/admin/blog', icon: FileText },
        { name: 'Case Studies', href: '/admin/case-studies', icon: Briefcase },
        { name: 'Services', href: '/admin/services', icon: Folders },
        { name: 'Templates', href: '/admin/templates', icon: Package },
        { name: 'Media Library', href: '/admin/media', icon: ImageIcon },
        { name: 'Contact Inbox', href: '/admin/contacts', icon: MessageSquare },
        { name: 'Users & Roles', href: '/admin/users', icon: Users },
    ]

    return (
        <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col h-full shadow-sm z-20 shrink-0">
            <div className="h-20 flex items-center px-6 border-b border-slate-200 dark:border-slate-800">
                <Link href="/" className="font-heading text-xl font-bold tracking-tight flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">L</div>
                    <span className="text-slate-900 dark:text-white">Admin Panel</span>
                </Link>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-8 space-y-2 hide-scrollbar">
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-2 mb-4">Core Modules</div>
                {navItems.map((item) => {
                    const isActive = pathname === item.href || (item.href !== '/admin' && pathname.startsWith(item.href))
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all font-medium text-[15px] ${isActive
                                ? 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                        >
                            <item.icon className={`w-5 h-5 ${isActive ? 'opacity-100' : 'opacity-70'}`} />
                            {item.name}
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-slate-200 dark:border-slate-800 mb-4">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all font-medium text-[15px]"
                >
                    <LogOut className="w-5 h-5 opacity-70" />
                    Sign Out
                </button>
            </div>
        </aside>
    )
}
