import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Trophy, Users, Zap, Target, HeartHandshake, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"

export const metadata = {
    title: "About Us | Layoutory",
    description: "Learn about Layoutory, our mission, values, and the team behind our premium web solutions.",
}

export default function AboutPage() {
    const values = [
        {
            title: "Excellence in Design",
            description: "We don't do 'good enough'. Every pixel is intentionally placed to optimize user experience and conversion.",
            icon: <Trophy className="w-6 h-6" />
        },
        {
            title: "Engineering First",
            description: "Beautiful design means nothing if it's slow. We prioritize modern, scalable tech stacks and strict performance budgets.",
            icon: <Zap className="w-6 h-6" />
        },
        {
            title: "Client Partnership",
            description: "We view our clients as long-term partners, integrating deeply with your team to understand your core business objectives.",
            icon: <HeartHandshake className="w-6 h-6" />
        },
        {
            title: "Uncompromising Quality",
            description: "Through rigorous QA and testing protocols, we deliver robust applications that stand the test of time.",
            icon: <ShieldCheck className="w-6 h-6" />
        }
    ]

    const metrics = [
        { value: "50+", label: "Products Launched" },
        { value: "99%", label: "Client Satisfaction" },
        { value: "12+", label: "Industry Awards" },
        { value: "5M+", label: "Users Reached" }
    ]

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute top-1/2 left-0 -ml-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            {/* Hero Section */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mb-24">
                <div className="text-center max-w-4xl mx-auto">
                    <span className="text-indigo-600 font-bold text-[13px] tracking-wide mb-4 inline-block uppercase">Our Story</span>
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        We build digital experiences that <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">drive growth</span>
                    </h1>
                    <p className="text-xl font-medium text-slate-600 dark:text-slate-400 leading-relaxed mb-10">
                        Layoutory was founded with a singular mission: to bridge the gap between world-class design and enterprise-grade engineering. We equip ambitious brands with the digital tools they need to dominate their markets.
                    </p>
                </div>
            </div>

            {/* Featured Image Row */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mb-32">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2rem] overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 shadow-xl hidden md:block mt-12">
                        <Image src="/images/mockups/case_study_1.png" alt="Office Culture" fill unoptimized className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>
                    <div className="relative aspect-square md:aspect-[3/4] rounded-[2rem] overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 shadow-xl z-20">
                        <Image src="/images/mockups/template_mockup_1.png" alt="Team collaborating" fill unoptimized className="object-cover" />
                    </div>
                    <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-[2rem] overflow-hidden bg-slate-200 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-800 shadow-xl hidden md:block -mt-12">
                        <Image src="/images/mockups/why_us_optimized.png" alt="Strategic Planning" fill unoptimized className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
                    </div>
                </div>
            </div>

            {/* Metrics Section */}
            <div className="bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800 py-20 mb-32 relative z-10">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
                        {metrics.map((metric, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="font-heading text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">
                                    {metric.value}
                                </div>
                                <div className="text-sm font-bold text-slate-500 uppercase tracking-widest">
                                    {metric.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Agency Values Section */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mb-32">
                <div className="flex flex-col lg:flex-row gap-16 xl:gap-24">

                    <div className="w-full lg:w-1/3">
                        <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-6">
                            Our Core Values
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8">
                            These principles guide everything we do—from how we structure our database schemas to how we communicate with our partners.
                        </p>
                        <Button asChild size="lg" className="h-14 px-8 text-[15px] font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all hidden lg:inline-flex">
                            <Link href="/services">View Our Services <ArrowRight className="w-4 h-4 ml-2" /></Link>
                        </Button>
                    </div>

                    <div className="w-full lg:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-8">
                        {values.map((v, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-100 dark:border-slate-800 shadow-sm shadow-slate-200/40 dark:shadow-none hover:-translate-y-1 transition-transform duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 border border-indigo-100 dark:border-indigo-800/50">
                                    {v.icon}
                                </div>
                                <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-3">{v.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
                                    {v.description}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* Meet the Team Placeholder */}
            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 mb-32">
                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-6">
                        Meet the Leadership
                    </h2>
                    <p className="text-lg text-slate-600 dark:text-slate-400 font-medium">
                        A collective of designers, engineers, and strategists obsessed with the internet.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { name: "Alex Sterling", role: "Founder & CEO", img: "https://i.pravatar.cc/300?u=1" },
                        { name: "Jordan Lee", role: "Head of Engineering", img: "https://i.pravatar.cc/300?u=2" },
                        { name: "Samira Patel", role: "Creative Director", img: "https://i.pravatar.cc/300?u=3" },
                        { name: "David Kim", role: "Lead Product Designer", img: "https://i.pravatar.cc/300?u=4" }
                    ].map((member, i) => (
                        <div key={i} className="group text-center">
                            <div className="relative aspect-square rounded-[2rem] bg-slate-200 dark:bg-slate-800 overflow-hidden mb-6 border border-slate-200/50 dark:border-slate-800">
                                <Image src={member.img} alt={member.name} fill unoptimized className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                            </div>
                            <h4 className="font-heading text-xl font-bold text-slate-900 dark:text-white mb-1">{member.name}</h4>
                            <p className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm uppercase tracking-wider">{member.role}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom CTA Block */}
            <div className="max-w-5xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center bg-indigo-600 rounded-[3rem] p-12 md:p-20 border border-indigo-500 shadow-2xl shadow-indigo-600/30 relative overflow-hidden">
                    <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-white mb-6 relative z-10 tracking-tight">
                        Ready to work with us?
                    </h2>
                    <p className="text-indigo-100 text-xl font-medium mb-10 relative z-10 max-w-2xl mx-auto">
                        Whether you need a full platform build or a strategic design system, let's talk about your next big move.
                    </p>
                    <div className="relative z-10 flex flex-col sm:flex-row gap-4 justify-center">
                        <Button asChild size="lg" className="h-16 px-10 text-lg font-bold bg-white text-indigo-600 hover:bg-slate-50 rounded-2xl shadow-lg transition-all">
                            <Link href="/contact">Start a Project <ArrowRight className="w-5 h-5 ml-2.5" /></Link>
                        </Button>
                    </div>

                    {/* Decorative background shapes */}
                    <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px] pointer-events-none" />
                    <div className="absolute bottom-[-20%] left-[-10%] w-[400px] h-[400px] bg-purple-500/30 rounded-full blur-[80px] pointer-events-none" />
                </div>
            </div>

        </div>
    )
}
