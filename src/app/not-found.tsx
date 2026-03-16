import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-2xl">
        <h1 className="font-heading text-[120px] md:text-[180px] font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20">
          404
        </h1>
        
        <div className="-mt-12 md:-mt-20">
          <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
            Page Not Found
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 font-medium mb-12 leading-relaxed">
            The page you're looking for was moved, removed, or never existed. 
            Don't worry, you can always head back to safety.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl px-8 h-14 font-bold shadow-xl shadow-indigo-500/25 w-full sm:w-auto">
              <Link href="/">
                <Home className="w-5 h-5 mr-2" /> Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-2xl px-8 h-14 font-bold glass-card w-full sm:w-auto">
              <Link href="/blog">
                <ArrowLeft className="w-5 h-5 mr-2" /> Browse Blog
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
