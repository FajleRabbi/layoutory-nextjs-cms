'use client'

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useDashboard } from '@/components/layout/dashboard/context'
import {
    LayoutDashboard,
    Settings,
    Download,
    MessageSquare,
    FileText,
    Images,
    FolderOpen,
    Briefcase,
    Layers,
    Users
} from 'lucide-react'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'

// Common links for customer
const dashboardLinks = [
    { name: 'Overview', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Downloads', href: '/dashboard/downloads', icon: Download },
    { name: 'My Requests', href: '/dashboard/requests', icon: MessageSquare },
    { name: 'Settings', href: '/dashboard/settings', icon: Settings },
]

// Admin links
const adminLinks = [
    { name: 'Overview', href: '/admin', icon: LayoutDashboard },
    { name: 'Pages', href: '/admin/pages', icon: FileText },
    { name: 'Blog', href: '/admin/blog', icon: FileText },
    { name: 'Case Studies', href: '/admin/case-studies', icon: Briefcase },
    { name: 'Services', href: '/admin/services', icon: Layers },
    { name: 'Templates', href: '/admin/templates', icon: FolderOpen },
    { name: 'Media', href: '/admin/media', icon: Images },
    { name: 'Inbox', href: '/admin/contacts', icon: MessageSquare },
    { name: 'Users', href: '/admin/users', icon: Users },
]

export function Sidebar({ isAdminConfig = false }: { isAdminConfig?: boolean }) {
    const pathname = usePathname()
    const { isSidebarCollapsed } = useDashboard()
    const links = isAdminConfig ? adminLinks : dashboardLinks

    return (
        <div className={cn(
            "hidden bg-white/40 dark:bg-slate-900/40 backdrop-blur-2xl md:flex flex-col h-full rounded-3xl border border-white/50 dark:border-slate-800/50 shadow-xl transition-all duration-300 z-40 overflow-hidden",
            isSidebarCollapsed ? "w-20" : "w-64"
        )}>
            <div className="flex h-full flex-col gap-4">
                <div className={cn(
                    "flex h-20 items-center lg:h-[80px]",
                    isSidebarCollapsed ? "justify-center px-0" : "px-6 lg:px-8"
                )}>
                    <Link href="/" className="flex w-full items-center gap-3 font-bold text-slate-800 dark:text-white">
                        <div className={cn("relative h-8 flex items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-md", isSidebarCollapsed ? "w-8 mx-auto" : "w-8 px-2 aspect-square")}>
                            <div className="w-3 h-3 bg-white rounded-full"></div>
                        </div>
                        {!isSidebarCollapsed && <span className="text-lg font-heading tracking-tight">Layoutory</span>}
                    </Link>
                </div>
                <div className="flex-1 overflow-auto py-2 px-3 scrollbar-hidden">
                    <nav className="grid items-start text-sm font-medium gap-2">
                        {links.map((link) => {
                            const Icon = link.icon
                            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/dashboard' && link.href !== '/admin')

                            const LinkContent = (
                                <Link
                                    href={link.href}
                                    className={cn(
                                        "flex items-center gap-3 rounded-2xl py-3 transition-all",
                                        isActive
                                            ? "bg-white/80 dark:bg-slate-800/80 text-indigo-600 dark:text-indigo-400 shadow-sm border border-white/60 dark:border-slate-700/60"
                                            : "text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-indigo-600",
                                        isSidebarCollapsed ? "justify-center px-0" : "px-4"
                                    )}
                                >
                                    <Icon className={cn("h-5 w-5 transition-colors", isActive && "text-indigo-600 dark:text-indigo-400")} />
                                    {!isSidebarCollapsed && <span className="text-[15px]">{link.name}</span>}
                                </Link>
                            )

                            if (isSidebarCollapsed) {
                                return (
                                    <Tooltip key={link.name}>
                                        <TooltipTrigger asChild>
                                            {LinkContent}
                                        </TooltipTrigger>
                                        <TooltipContent side="right" className="rounded-xl glass-card border-white/50">
                                            {link.name}
                                        </TooltipContent>
                                    </Tooltip>
                                )
                            }
                            return <React.Fragment key={link.name}>{LinkContent}</React.Fragment>
                        })}
                    </nav>
                </div>

                {/* User Profile Mini Block at bottom */}
                {!isAdminConfig && !isSidebarCollapsed && (
                    <div className="p-4 mt-auto">
                        <div className="flex items-center gap-3 p-3 rounded-2xl bg-white/50 dark:bg-slate-800/50 border border-white/50 dark:border-slate-700">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-400 to-orange-500 overflow-hidden shrink-0">
                                <Image src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100" alt="Avatar" width={40} height={40} className="object-cover" />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-bold text-slate-800 dark:text-white truncate">Jonathan Hope</span>
                                <span className="text-xs font-medium text-slate-500 truncate">john@email.com</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
