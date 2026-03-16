'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'
import { Menu, X, Sparkles } from 'lucide-react'

export function Navbar() {
    const pathname = usePathname()
    const supabase = createClient()
    const [user, setUser] = useState<any>(null)
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession()
            setUser(session?.user || null)
        }
        checkUser()
    }, [supabase.auth])

    const navLinks = [
        { name: 'Services', href: '/services' },
        { name: 'Portfolio', href: '/case-studies' },
        { name: 'Template Kits', href: '/templates' },
        { name: 'Blog', href: '/blog' },
        { name: 'About', href: '/about' },
        { name: 'Contact', href: '/contact' },
    ]

    return (
        <header className="relative z-50 w-full glass border-b border-indigo-500/10">
            <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <Link href="/" className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        Layoutory
                    </Link>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className={`text-[15px] font-medium transition-colors hover:text-indigo-600 dark:hover:text-indigo-400 ${pathname.startsWith(link.href) ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'text-slate-600 dark:text-slate-300'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Actions (Desktop) */}
                <div className="hidden lg:flex items-center gap-4">
                    {user ? (
                        <Button asChild variant="ghost" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 h-10 px-5 rounded-xl font-medium">
                            <Link href="/dashboard">Dashboard</Link>
                        </Button>
                    ) : (
                        <Button asChild variant="ghost" className="text-slate-600 dark:text-slate-300 hover:text-indigo-600 h-10 px-5 rounded-xl font-medium">
                            <Link href="/login">Login</Link>
                        </Button>
                    )}
                    <Button asChild className="h-10 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white transition-all rounded-xl shadow-lg shadow-indigo-500/25 font-semibold text-[15px]">
                        <Link href="/contact">Get a Free Quote</Link>
                    </Button>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="lg:hidden flex items-center">
                    <Button variant="ghost" size="icon" className="rounded-xl" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X className="h-6 w-6 text-slate-800 dark:text-white" /> : <Menu className="h-6 w-6 text-slate-800 dark:text-white" />}
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="lg:hidden absolute top-[100%] left-0 w-full bg-white dark:bg-slate-950 z-40 border-b border-slate-100 dark:border-slate-800 shadow-xl">
                    <div className="flex flex-col space-y-4 px-6 py-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`text-[17px] font-medium tracking-tight ${pathname.startsWith(link.href) ? 'text-indigo-600' : 'text-slate-800 dark:text-white'}`}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="h-px bg-slate-200 dark:bg-slate-700 my-4 w-full" />
                        {user ? (
                            <Button asChild variant="outline" className="w-full justify-center rounded-xl h-12 text-base font-medium" onClick={() => setMobileMenuOpen(false)}>
                                <Link href="/dashboard">Dashboard</Link>
                            </Button>
                        ) : (
                            <Button asChild variant="outline" className="w-full justify-center rounded-xl h-12 text-base font-medium" onClick={() => setMobileMenuOpen(false)}>
                                <Link href="/login">Login</Link>
                            </Button>
                        )}
                        <Button asChild className="w-full justify-center rounded-xl h-12 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium text-base shadow-lg shadow-indigo-500/25 mt-4" onClick={() => setMobileMenuOpen(false)}>
                            <Link href="/contact">Get a Free Quote</Link>
                        </Button>
                    </div>
                </div>
            )}
        </header>
    )
}
