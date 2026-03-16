'use client'

import { CircleUser, Menu, Search, PanelLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Image from 'next/image'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from '@/components/ui/command'
import { signOut } from '@/app/actions/auth'
import { useDashboard } from '@/components/layout/dashboard/context'
import { Badge } from '@/components/ui/badge'
import React from 'react'

export function Topbar({ isAdminConfig = false }: { isAdminConfig?: boolean }) {
    const { toggleSidebar } = useDashboard()
    const [open, setOpen] = React.useState(false)

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }
        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    return (
        <header className="flex h-20 items-center justify-between gap-4 bg-transparent px-6 lg:px-10 sticky top-0 z-30 pt-4 pb-2 border-b border-white/20 dark:border-slate-800/20">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" className="shrink-0 rounded-xl hover:bg-white/50 dark:hover:bg-slate-800/50" onClick={toggleSidebar}>
                    <PanelLeft className="h-5 w-5 text-slate-600 dark:text-slate-300" />
                    <span className="sr-only">Toggle navigation menu</span>
                </Button>
                <div>
                    <h2 className="text-xl font-heading font-bold text-slate-800 dark:text-white hidden sm:block">
                        {isAdminConfig ? 'Admin Workspace' : 'Dashboard'}
                    </h2>
                    <p className="text-xs text-slate-500 font-medium hidden sm:block">Welcome back to Layoutory</p>
                </div>
            </div>

            <div className="flex items-center gap-4 flex-1 justify-end">
                <div className="w-full max-w-sm hidden md:flex relative group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-hover:text-indigo-500 transition-colors" />
                    <Button
                        variant="outline"
                        className="relative h-10 w-full justify-start rounded-full bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm text-sm font-medium text-slate-500 shadow-sm border border-white/60 dark:border-slate-700 hover:bg-white dark:hover:bg-slate-800 hover:border-indigo-200 transition-all pl-10"
                        onClick={() => setOpen(true)}
                    >
                        <span>Search anywhere...</span>
                        <kbd className="pointer-events-none absolute right-[0.4rem] top-[0.4rem] hidden h-6 select-none items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-700 px-2 font-mono text-[10px] font-bold opacity-100 sm:flex text-slate-500">
                            <span className="text-xs">⌘</span>K
                        </kbd>
                    </Button>
                </div>

                <CommandDialog open={open} onOpenChange={setOpen}>
                    <CommandInput placeholder="Type a command or search..." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="Suggestions">
                            <CommandItem onSelect={() => setOpen(false)}>Templates</CommandItem>
                            <CommandItem onSelect={() => setOpen(false)}>Case Studies</CommandItem>
                            <CommandItem onSelect={() => setOpen(false)}>Blog</CommandItem>
                        </CommandGroup>
                        <CommandGroup heading="Settings">
                            <CommandItem onSelect={() => setOpen(false)}>Profile</CommandItem>
                            <CommandItem onSelect={() => setOpen(false)}>Billing</CommandItem>
                        </CommandGroup>
                    </CommandList>
                </CommandDialog>

                {isAdminConfig && (
                    <Badge variant="outline" className="hidden sm:inline-flex rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800 font-bold px-3 py-1">
                        Admin
                    </Badge>
                )}

                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="rounded-full bg-white/60 dark:bg-slate-800/60 shadow-sm border border-white/80 dark:border-slate-700 hover:scale-105 transition-transform overflow-hidden relative w-10 h-10">
                            <Image src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&h=100" alt="Avatar" width={40} height={40} className="object-cover" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-2xl border border-white/50 dark:border-slate-700 shadow-2xl p-2 font-medium">
                        <DropdownMenuLabel className="px-3 py-2 text-slate-800 dark:text-white font-bold">My Account</DropdownMenuLabel>
                        <DropdownMenuSeparator className="bg-slate-200 dark:bg-slate-700" />
                        {isAdminConfig && (
                            <DropdownMenuItem className="sm:hidden font-bold text-indigo-600 rounded-xl">
                                Admin Mode
                            </DropdownMenuItem>
                        )}
                        <DropdownMenuItem className="rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">Profile Settings</DropdownMenuItem>
                        <DropdownMenuItem className="rounded-xl cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800">Support Request</DropdownMenuItem>
                        <DropdownMenuSeparator className="bg-slate-200 dark:bg-slate-700" />
                        <DropdownMenuItem onClick={() => signOut()} className="rounded-xl cursor-pointer text-red-600 focus:bg-red-50 focus:text-red-600 dark:focus:bg-red-900/20 font-bold">Logout</DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    )
}
