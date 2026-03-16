import { ContactForm } from "@/components/forms/contact-form"
import { Mail, MapPin, Clock, ShieldCheck, Zap, HeartHandshake } from "lucide-react"

export const metadata = {
    title: "Contact Us | Layoutory",
    description: "Get in touch with Layoutory to start your next web project. We typically reply within 24 hours.",
}

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">extraordinary</span>
                    </h1>
                    <p className="text-xl font-medium text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Fill out the form below and we'll get back to you within 24 hours. We're excited to learn about your goals.
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 xl:gap-20">

                    {/* Left Column: Form */}
                    <div className="w-full lg:w-[60%] order-2 lg:order-1">
                        <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-10 lg:p-12 shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-100 dark:border-slate-800">
                            <h2 className="font-heading text-2xl font-bold text-slate-900 dark:text-white mb-8">
                                Project details
                            </h2>
                            <ContactForm />
                        </div>
                    </div>

                    {/* Right Column: Contact Info & Trust Elements */}
                    <div className="w-full lg:w-[40%] flex flex-col order-1 lg:order-2 space-y-12">

                        {/* Quick Contact Box */}
                        <div className="bg-indigo-600 rounded-[2rem] p-8 md:p-10 text-white shadow-xl shadow-indigo-600/20">
                            <h3 className="font-heading text-2xl font-bold text-white mb-8">Contact Information</h3>

                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-indigo-500/30 flex items-center justify-center shrink-0">
                                        <Mail className="w-5 h-5 text-indigo-100" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-indigo-100 mb-1">Email Us</h4>
                                        <p className="font-bold text-lg">hello@layoutory.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-indigo-500/30 flex items-center justify-center shrink-0">
                                        <Clock className="w-5 h-5 text-indigo-100" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-indigo-100 mb-1">Response Time</h4>
                                        <p className="font-bold text-lg">Within 24 Hours</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-indigo-500/30 flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5 text-indigo-100" />
                                    </div>
                                    <div>
                                        <h4 className="font-semibold text-indigo-100 mb-1">Location</h4>
                                        <p className="font-bold text-lg leading-tight">Remote Agency<br />Operating Worldwide</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 md:p-10 shadow-sm border border-slate-100 dark:border-slate-800">
                            <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-6">Why Partner With Us?</h3>

                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-indigo-50 dark:bg-indigo-900/40 flex items-center justify-center shrink-0">
                                        <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-[15px]">Blazing Fast Delivery</h4>
                                        <p className="text-slate-500 text-sm font-medium">We iterate quickly with modern tech stacks.</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-900/40 flex items-center justify-center shrink-0">
                                        <ShieldCheck className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-[15px]">Enterprise Security</h4>
                                        <p className="text-slate-500 text-sm font-medium">Robust architectures and data protection.</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-rose-50 dark:bg-rose-900/40 flex items-center justify-center shrink-0">
                                        <HeartHandshake className="w-6 h-6 text-rose-600 dark:text-rose-400" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 dark:text-white text-[15px]">Dedicated Partner</h4>
                                        <p className="text-slate-500 text-sm font-medium">We treat your product as our own.</p>
                                    </div>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    )
}
