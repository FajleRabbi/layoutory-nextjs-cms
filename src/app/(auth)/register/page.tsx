import Link from "next/link"
import { RegisterForm } from "@/components/forms/register-form"
import { ArrowLeft } from "lucide-react"

export const metadata = {
    title: "Create an Account | Layoutory",
}

export default function RegisterPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 flex flex-col items-center">
                <Link href="/" className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 mb-8 transition-colors group">
                    <ArrowLeft className="w-4 h-4 mr-1.5 group-hover:-translate-x-1 transition-transform" /> Back to home
                </Link>
                <h2 className="font-heading text-center text-3xl font-extrabold text-slate-900 dark:text-white mb-2 tracking-tight">
                    Create your account
                </h2>
                <p className="text-center text-sm font-medium text-slate-500">
                    Join to access free templates and manage your projects.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-[480px] relative z-10">
                <div className="bg-white dark:bg-slate-900 py-10 px-6 sm:px-12 shadow-xl shadow-slate-200/50 dark:shadow-none sm:rounded-[2rem] border border-slate-100 dark:border-slate-800">
                    <RegisterForm />

                    <div className="mt-8 text-center text-sm font-medium text-slate-500">
                        Already have an account?{' '}
                        <Link href="/login" className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors">
                            Log in
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
