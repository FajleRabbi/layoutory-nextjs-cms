import { Sidebar } from '@/components/admin/sidebar'
import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient()
  const { data: { session } } = await supabase.auth.getSession()

  if (!session) {
    redirect('/login')
  }

  // Role verification (Admin/Editor check)
  const { data: profile } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', session.user.id)
    .single()

  if (profile?.role === 'customer' || !profile?.role) {
    redirect('/dashboard') // Redirect standard users away from admin
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans">
      <Sidebar />
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
