import { createClient } from '@/lib/supabase/server'
import { Download } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export const metadata = {
    title: "My Downloads | Layoutory",
}

export default async function DownloadsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    const { data: downloads } = await supabase
        .from('downloads')
        .select(`
      id,
      downloaded_at,
      template_id,
      templates (
        name,
        slug,
        category,
        preview_image,
        download_url
      )
    `)
        .eq('user_id', user?.id)
        .order('downloaded_at', { ascending: false })

    return (
        <div className="max-w-6xl mx-auto pt-6">
            <div className="mb-12">
                <h1 className="font-heading text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                    Template Downloads
                </h1>
                <p className="text-xl font-medium text-slate-500">
                    Access all of your purchased and free template kits here.
                </p>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 overflow-hidden">

                {/* Table header */}
                <div className="hidden md:grid grid-cols-12 gap-6 bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-100 dark:border-slate-800 uppercase tracking-widest text-[11px] font-black text-indigo-500">
                    <div className="col-span-6">Template Asset</div>
                    <div className="col-span-3">Category</div>
                    <div className="col-span-3 text-right">Action</div>
                </div>

                {downloads && downloads.length > 0 ? (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 flex flex-col">
                        {downloads.map((d: any) => (
                            <div key={d.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 items-center hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">

                                {/* Template Info block */}
                                <div className="col-span-1 md:col-span-6 flex items-center gap-6">
                                    <div className="w-24 h-16 md:w-32 md:h-20 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden relative shrink-0">
                                        <Image src={d.templates.preview_image || '/images/mockups/template_mockup_1.png'} alt={d.templates.name} fill unoptimized className="object-cover" />
                                    </div>
                                    <div className="flex flex-col">
                                        <h3 className="font-heading text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-1 leading-snug">
                                            <Link href={`/templates/${d.templates.slug}`} className="hover:text-indigo-600 transition-colors">
                                                {d.templates.name}
                                            </Link>
                                        </h3>
                                        <span className="text-sm font-medium text-slate-400">
                                            Downloaded {new Date(d.downloaded_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>

                                {/* Category Status */}
                                <div className="col-span-1 md:col-span-3 hidden md:flex items-center">
                                    <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-bold tracking-widest uppercase">
                                        {d.templates.category}
                                    </span>
                                </div>

                                <div className="col-span-1 md:col-span-3 flex md:justify-end">
                                    <form action={`/api/templates/${d.template_id}/download`} method="POST" className="w-full md:w-auto">
                                        <button type="submit" className="w-full inline-flex items-center justify-center h-12 px-6 rounded-xl bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:hover:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 font-bold transition-colors">
                                            <Download className="w-4 h-4 mr-2" /> Download Source
                                        </button>
                                    </form>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-24 flex flex-col items-center justify-center text-center px-6">
                        <div className="w-24 h-24 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-8">
                            <Download className="w-10 h-10 text-slate-400" />
                        </div>
                        <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-4">No Downloads Yet</h3>
                        <p className="text-slate-500 font-medium mb-8 max-w-sm">
                            You haven't claimed any templates yet. Browse our library to find your next starter kit.
                        </p>
                        <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-12 px-8 font-bold">
                            <Link href="/templates">Browse Library</Link>
                        </Button>
                    </div>
                )}

            </div>
        </div>
    )
}
