import Link from 'next/link'
import { Linkedin, Twitter, Github, Mail, Sparkles } from 'lucide-react'

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="relative z-10 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border-t border-slate-200 dark:border-slate-800 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand & Tagline */}
                    <div className="flex flex-col gap-6 lg:col-span-1">
                        <Link href="/" className="font-heading text-2xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                                <Sparkles className="w-4 h-4 text-white" />
                            </div>
                            Layoutory
                        </Link>
                        <p className="text-[15px] font-medium text-slate-500 dark:text-slate-400 leading-relaxed max-w-sm">
                            Premium digital product agency crafting high-performance, beautiful websites and ready-made functional template kits.
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <a href="#" className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all shadow-sm border border-slate-200 dark:border-slate-800" aria-label="LinkedIn">
                                <Linkedin className="h-4 w-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all shadow-sm border border-slate-200 dark:border-slate-800" aria-label="Twitter">
                                <Twitter className="h-4 w-4" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-all shadow-sm border border-slate-200 dark:border-slate-800" aria-label="GitHub">
                                <Github className="h-4 w-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links Grid */}
                    <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="font-heading font-bold text-slate-900 dark:text-white mb-6 text-sm uppercase tracking-widest text-indigo-600 dark:text-indigo-400">Services</h4>
                            <ul className="space-y-4">
                                <li><Link href="/services/web-design" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Custom Web Design</Link></li>
                                <li><Link href="/services/development" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Next.js Development</Link></li>
                                <li><Link href="/services/ecommerce" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">eCommerce Builds</Link></li>
                                <li><Link href="/services/optimization" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Speed Optimization</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-heading font-bold text-slate-900 dark:text-white mb-6 text-sm uppercase tracking-widest text-purple-600 dark:text-purple-400">Company</h4>
                            <ul className="space-y-4">
                                <li><Link href="/case-studies" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Portfolio</Link></li>
                                <li><Link href="/templates" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Template Kits</Link></li>
                                <li><Link href="/blog" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Latest Posts</Link></li>
                                <li><Link href="/about" className="text-[15px] font-medium text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">About the Team</Link></li>
                            </ul>
                        </div>

                        <div className="col-span-2 md:col-span-1 glass-card p-6 bg-slate-50/80 dark:bg-slate-900/80 border-slate-200/50 dark:border-slate-800/50">
                            <h4 className="font-heading font-bold text-slate-900 dark:text-white mb-2 text-base">Let's talk specs.</h4>
                            <p className="text-[14px] font-medium text-slate-500 dark:text-slate-400 mb-6">Reach out directly to the lead engineers.</p>
                            <a href="mailto:hello@layoutory.com" className="group flex items-center gap-3 w-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 hover:border-indigo-500 hover:shadow-md transition-all">
                                <Mail className="w-5 h-5 text-indigo-500" />
                                <span className="text-[14px] font-bold text-slate-700 dark:text-slate-200 group-hover:text-indigo-600">hello@layoutory.com</span>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
                    <p className="text-slate-400 dark:text-slate-500 text-[14px] font-semibold tracking-wide">
                        &copy; {currentYear} Layoutory Software. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        <Link href="/privacy" className="text-slate-400 dark:text-slate-500 text-[14px] font-medium hover:text-indigo-600 transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="text-slate-400 dark:text-slate-500 text-[14px] font-medium hover:text-indigo-600 transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
