import { createClient } from '@/lib/supabase/server'
import { Settings, ShieldCheck, Fingerprint } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export const metadata = {
    title: "Account Settings | Layoutory",
}

export default async function SettingsPage() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    return (
        <div className="max-w-4xl mx-auto pt-6">
            <div className="mb-12">
                <h1 className="font-heading text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                    Account Settings
                </h1>
                <p className="text-xl font-medium text-slate-500">
                    Manage your personal information and security.
                </p>
            </div>

            <div className="grid grid-cols-1 gap-12">

                {/* Profile Section */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 p-8 md:p-12">
                    <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                        <Fingerprint className="w-6 h-6 text-indigo-500" /> Account Details
                    </h2>
                    <div className="max-w-2xl space-y-6">
                        <div>
                            <Label htmlFor="email" className="text-slate-700 dark:text-slate-300 font-bold">Email Address</Label>
                            <Input id="email" readOnly value={user?.email || ''} className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12 mt-2 font-medium text-slate-500" />
                            <p className="text-xs text-slate-400 mt-2 font-medium">To change your email address, please contact support.</p>
                        </div>
                        <div>
                            <Label htmlFor="name" className="text-slate-700 dark:text-slate-300 font-bold">Display Name</Label>
                            <Input id="name" defaultValue={user?.user_metadata?.display_name || ''} className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12 mt-2 font-medium" />
                        </div>

                        <Button className="w-full sm:w-auto h-12 px-8 font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 mt-6">
                            Update Profile
                        </Button>
                    </div>
                </div>

                {/* Security Section */}
                <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-100 dark:border-slate-800 p-8 md:p-12 mb-20">
                    <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                        <ShieldCheck className="w-6 h-6 text-emerald-500" /> Security
                    </h2>
                    <div className="max-w-2xl space-y-6">
                        <div>
                            <Label htmlFor="new-pwd" className="text-slate-700 dark:text-slate-300 font-bold">New Password</Label>
                            <Input id="new-pwd" type="password" placeholder="•••••••••" className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12 mt-2" />
                        </div>
                        <Button className="w-full sm:w-auto h-12 px-8 font-bold bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 text-white rounded-xl mt-6">
                            Change Password
                        </Button>
                    </div>

                    <div className="border-t border-slate-100 dark:border-slate-800 mt-12 pt-12 max-w-2xl">
                        <h3 className="font-heading text-xl font-bold text-red-600 dark:text-red-400 mb-4">Danger Zone</h3>
                        <p className="text-sm font-medium text-slate-500 mb-6">
                            Once you delete your account, there is no going back. All of your template downloads and project requests will be permanently deleted.
                        </p>
                        <Button variant="outline" className="h-12 px-8 font-bold border-red-200 hover:border-red-300 text-red-600 hover:bg-red-50 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400 dark:hover:bg-red-900/40 rounded-xl">
                            Delete Account
                        </Button>
                    </div>
                </div>

            </div>
        </div>
    )
}
