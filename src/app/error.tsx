'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { RefreshCcw, Home } from 'lucide-react'
import Link from 'next/link'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 text-center max-w-2xl">
        <div className="w-24 h-24 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-8 border border-red-200 dark:border-red-800/50">
          <RefreshCcw className="w-10 h-10 text-red-600 dark:text-red-400" />
        </div>
        
        <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">
          Something went wrong!
        </h2>
        <p className="text-xl text-slate-600 dark:text-slate-400 font-medium mb-12 leading-relaxed">
          An unexpected error occurred. Our team has been notified and we're working to fix it.
          {error.digest && <span className="block mt-4 text-sm font-mono opacity-50 text-slate-500">Error ID: {error.digest}</span>}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            onClick={() => reset()}
            size="lg" 
            className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl px-8 h-14 font-bold shadow-xl shadow-indigo-500/25 w-full sm:w-auto"
          >
            <RefreshCcw className="w-5 h-5 mr-2" /> Try Again
          </Button>
          <Button asChild variant="outline" size="lg" className="rounded-2xl px-8 h-14 font-bold glass-card w-full sm:w-auto">
            <Link href="/">
              <Home className="w-5 h-5 mr-2" /> Back to Home
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
