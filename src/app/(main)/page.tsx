import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/server'
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, Layout, Zap, Search, PenTool, Code, MonitorSmartphone, Settings, ShieldCheck, HeartPulse, BadgePercent, Building, GraduationCap, MapPin, Smile, Star, Quote, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { HeroMockup } from '@/components/animations/hero-mockup'
import { GlobalAnimations } from '@/components/animations/global-animations'
import { StackedCaseStudies } from '@/components/sections/stacked-case-studies'
import { TemplateKits } from '@/components/sections/template-kits'
import { TestimonialSlider } from '@/components/sections/testimonial-slider'

export const revalidate = 60

export default async function HomePage() {
  const supabase = await createClient()

  // Fetch from the DB
  // Fetch from the DB
  const [
    { data: services },
    { data: caseStudies },
    { data: templates },
    { data: pageContent },
    { data: blogPosts },
  ] = await Promise.all([
    supabase.from('services').select('*').eq('status', 'published').order('order_index').limit(4),
    supabase.from('case_studies').select('*').eq('status', 'published').order('published_at', { ascending: false }).limit(6),
    supabase.from('templates').select('*').eq('status', 'published').order('created_at', { ascending: false }).limit(6),
    supabase.from('page_content').select('*'),
    supabase.from('blog_posts').select('*').eq('status', 'published').order('published_at', { ascending: false }).limit(3)
  ])

  // Extract sections or fallbacks
  const contentMap = new Map(pageContent?.map((item: any) => [item.section_key, item.content]) || [])

  const hero = contentMap.get('hero') || {
    is_section_visible: true,
    badge: "Premium Digital Agency & Template Studio",
    h1_line1: "Build digital products that",
    h1_highlight: "perform beautifully.",
    subtext: "We design and engineer high-performance web experiences and premium templates tailored for ambitious startups, creators, and enterprise brands.",
    primary_cta_label: "Get a Free Quote",
    primary_cta_link: "/contact",
    secondary_cta_label: "View Our Work",
    secondary_cta_link: "/case-studies"
  }

  const trust_bar = contentMap.get('trust_bar') || { is_section_visible: true, heading: "Trusted by 100+ Brands" }

  const features = contentMap.get('features') || {
    is_section_visible: true,
    badge: "WHAT SETS US APART",
    heading: "Features",
    subtext: "We provide all the advantages that can simplify your digital presence and scaling operations without any further requirements."
  }

  const execution = contentMap.get('execution') || {
    is_section_visible: true,
    badge: "Our Execution Model",
    heading: "A highly engineered process.",
    subtext: "No guessing. Clear milestones, flawless execution, and strictly typed standards that guarantee project success."
  }

  const case_studies_heading = contentMap.get('case_studies_heading') || {
    is_section_visible: true,
    heading: "Featured Case Studies.",
    subtext: "Explore how we transformed complex technical problems into elegant user experiences."
  }

  const templates_heading = contentMap.get('templates_heading') || {
    is_section_visible: true,
    heading: "Premium Template Kits.",
    subtext: "Accelerate your launch with production-ready designs."
  }

  const testimonials = contentMap.get('testimonials') || { is_section_visible: true }

  const blog_heading = contentMap.get('blog_heading') || { is_section_visible: true, heading: "More blogs & articles" }

  const cta_block = contentMap.get('cta_block') || {
    is_section_visible: true,
    h2_line1: "Ready to build something",
    h2_highlight: "incredible?",
    subtext: "Tell us about your project requirements and let's craft a digital strategy.",
    primary_cta_label: "Start a Project",
    primary_cta_link: "/contact",
    secondary_cta_label: "Browse Templates",
    secondary_cta_link: "/templates"
  }

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white dark:bg-slate-950 overflow-clip">
      <GlobalAnimations />

      {/* 2. HERO SECTION */}
      {hero.is_section_visible !== false && (
        <section className="relative z-10 w-full pt-16 pb-24 md:pt-24 md:pb-32 px-6 lg:px-12 flex flex-col items-center">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative">
            <Badge variant="outline" className="mb-8 py-2 px-5 glass-card text-indigo-700 dark:text-indigo-300 font-medium tracking-wide">
              {hero.badge}
            </Badge>
            <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1] mb-6">
              {hero.h1_line1} <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">{hero.h1_highlight}</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mb-10 leading-relaxed font-medium">
              {hero.subtext}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <Button asChild size="lg" className="h-14 px-8 text-base font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-2xl shadow-lg shadow-indigo-500/25 transition-all w-full sm:w-auto">
                <Link href={hero.primary_cta_link}>{hero.primary_cta_label}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-base font-semibold glass-card text-slate-800 dark:text-white hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl w-full sm:w-auto transition-all">
                <Link href={hero.secondary_cta_link}>{hero.secondary_cta_label}</Link>
              </Button>
            </div>
          </div>

          {/* Floating Mockup Visual */}
          {hero.hero_image ? (
            <div className="relative w-full max-w-5xl mx-auto mt-16 overflow-hidden bg-slate-100 flex items-center justify-center">
              <Image src={hero.hero_image} alt="Hero image" width={1200} height={800} className="w-full h-auto" sizes="(max-width: 768px) 100vw, 1200px" />
            </div>
          ) : (
            <HeroMockup />
          )}
        </section>
      )}

      {/* 3. TRUST BAR / SOCIAL PROOF STRIP */}
      {trust_bar.is_section_visible !== false && (
        <section className="relative z-10 w-full py-10 border-y border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 opacity-70 grayscale transition-all hover:grayscale-0">
              <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest text-center md:text-left flex-shrink-0">
                {trust_bar.heading}
              </p>
              <div className="flex flex-wrap justify-center md:justify-end gap-x-12 gap-y-6 flex-1">
                <div className="font-heading font-black text-xl flex items-center gap-2"><div className="w-6 h-6 rounded-full bg-indigo-500 text-white flex justify-center items-center text-xs"><Zap className="w-3 h-3" /></div> UPWORK</div>
                <div className="font-heading font-black text-xl flex items-center gap-2 text-blue-500"><Star className="w-5 h-5 fill-current" /> Clutch</div>
                <div className="font-heading font-black text-xl flex items-center gap-2 text-red-500"><div className="w-6 h-6 rounded bg-red-500 text-white flex justify-center items-center text-xs">G</div> Google</div>
                <div className="font-heading font-black text-xl flex items-center gap-2 text-slate-800 dark:text-white">Award Awwwards</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. SERVICES BENTO GRID */}
      {features.is_section_visible !== false && (
        <section className="relative z-10 w-full py-24 md:py-32 px-6 lg:px-8 bg-slate-50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto flex flex-col gap-12">

            {/* Top row split: Left text, Right grid of features */}
            <div className="flex flex-col lg:flex-row gap-16 items-start">
              <div className="lg:w-1/3 flex flex-col gap-4">
                <span className="text-xs font-bold tracking-widest text-indigo-500 uppercase">{features.badge}</span>
                <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-2">
                  <Link href="/services" className="hover:text-indigo-600 transition-colors">{features.heading}</Link>
                </h2>
                <p className="text-slate-500 font-medium leading-relaxed">
                  {features.subtext}
                </p>
              </div>
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
                {services && services.length > 0 ? services.map((item, i) => (
                  <Link href={`/services/${item.slug}`} key={item.id} className="flex gap-4 p-4 transition-all hover:bg-white dark:hover:bg-slate-900 rounded-2xl cursor-pointer hover:shadow-xl hover:shadow-slate-200/40 dark:hover:shadow-none border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                    <div className={`mt-1 flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-indigo-500 bg-indigo-50 dark:bg-opacity-10`}>
                      <Layout className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-1.5">{item.title}</h3>
                      <p className="text-sm font-medium text-slate-500 leading-relaxed">{item.short_description || item.overview}</p>
                    </div>
                  </Link>
                )) : (
                  <div className="col-span-2 p-8 border border-dashed rounded-2xl text-center text-slate-500">
                    No services published yet.
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Bento Grid block */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

              {/* Large Text Card */}
              <div className="col-span-1 md:col-span-3 lg:col-span-2 bg-white dark:bg-slate-900 rounded-[2.5rem] p-10 md:p-14 flex flex-col justify-center border border-slate-100 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px]"></div>
                <div className="relative z-10">
                  <h3 className="font-heading text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight max-w-xl">
                    Developed from scratch for seamless online functionality
                  </h3>
                  <p className="text-slate-500 font-medium text-lg mb-10 max-w-lg leading-relaxed">
                    Using technology to make web experiences simpler, smarter, and more rewarding for your end users.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Button asChild className="rounded-full bg-indigo-600 hover:bg-indigo-700 text-white px-8 h-14 text-[15px] font-bold shadow-lg shadow-indigo-600/30 transition-transform hover:-translate-y-1">
                      <Link href="/contact">Get Started</Link>
                    </Button>
                    <Button asChild variant="outline" className="rounded-full px-8 h-14 text-[15px] font-bold text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-transform hover:-translate-y-1">
                      <Link href="/about">Learn More</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Solid Purple Card */}
              <Link href="/services" className="block col-span-1 rounded-[2.5rem] bg-[#7848f4] p-10 flex flex-col justify-between text-white shadow-xl shadow-purple-600/30 overflow-hidden relative group transition-transform hover:-translate-y-1">
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700 pointer-events-none"></div>
                <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-black opacity-10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center mb-12 bg-white/10 backdrop-blur-sm relative z-10 transition-transform group-hover:rotate-12 pointer-events-none">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <div className="relative z-10 pointer-events-none">
                  <h4 className="font-heading text-2xl md:text-3xl font-bold mb-4 leading-tight text-white">Build wealth with extreme planning</h4>
                  <p className="text-white opacity-90 font-medium text-[15px] leading-relaxed mb-8">
                    Every project has a built-in strategy process. We contribute to your absolute success from day one.
                  </p>
                  <div className="flex items-center gap-2 text-[15px] font-bold border border-white/30 rounded-full px-5 py-2 group-hover:bg-white/20 transition-colors w-fit text-white">
                    View More <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>

              {/* Solid Indigo Card with Geo Patterns */}
              <Link href="/services" className="col-span-1 rounded-[2.5rem] bg-[#4f46e5] p-10 flex flex-col text-white shadow-xl shadow-indigo-600/30 overflow-hidden relative group transition-transform hover:-translate-y-1 block">
                {/* Abstract Geo Pattern Mockup */}
                <div className="absolute bottom-[-10%] right-[-10%] opacity-30 group-hover:scale-110 transition-transform duration-1000 rotate-[30deg] pointer-events-none">
                  <div className="grid grid-cols-2 gap-2 w-48 h-48">
                    <div className="bg-white rounded-full"></div>
                    <div className="bg-white rounded-tl-full rounded-br-full"></div>
                    <div className="bg-white rounded-bl-full rounded-tr-full"></div>
                    <div className="bg-white rounded-full"></div>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent pointer-events-none"></div>

                <div className="relative z-10 h-full flex flex-col justify-end pointer-events-none">
                  <div className="w-14 h-14 mb-auto rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/20 transition-transform group-hover:-rotate-12">
                    <Code className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="font-heading text-2xl md:text-3xl font-bold mt-12 mb-4 leading-tight text-white">Improved tech yields greater value</h4>
                  <div className="flex items-center w-fit gap-2 text-[14px] font-bold border border-white/30 rounded-full px-5 py-2 group-hover:bg-white/20 transition-colors mt-4 text-white">
                    View More <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>

              {/* Light Cards spanning 2 cols */}
              <div className="col-span-1 md:col-span-3 lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Link href="/services" className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 border border-slate-100 dark:border-slate-800 flex flex-col gap-6 shadow-xl shadow-slate-200/40 dark:shadow-none transition-transform hover:-translate-y-1 group block pointer-events-auto">
                  <div className="w-14 h-14 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-extrabold text-slate-900 dark:text-white text-xl md:text-2xl mt-auto transition-colors group-hover:text-indigo-600 dark:group-hover:text-indigo-400">Real Time Problem Solution</h4>
                  <p className="text-[15px] font-medium text-slate-500 leading-relaxed">
                    Build your beautiful agency website with us that converts more visitors than any other website and the ability to interact.
                  </p>
                </Link>
                <Link href="/services" className="bg-white dark:bg-slate-900 rounded-[2.5rem] p-8 md:p-10 border border-slate-100 dark:border-slate-800 flex flex-col gap-6 shadow-xl shadow-slate-200/40 dark:shadow-none transition-transform hover:-translate-y-1 group block pointer-events-auto">
                  <div className="w-14 h-14 rounded-full bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <BadgePercent className="w-6 h-6" />
                  </div>
                  <h4 className="font-heading font-extrabold text-slate-900 dark:text-white text-xl md:text-2xl mt-auto transition-colors group-hover:text-purple-600 dark:group-hover:text-purple-400">Quick & Easy Transaction</h4>
                  <p className="text-[15px] font-medium text-slate-500 leading-relaxed">
                    Integrate stripe seamlessly for rapid, frictionless payments that users trust. High-converting flow out of the box.
                  </p>
                </Link>
              </div>

            </div>
          </div>
        </section>
      )}

      {/* 5. HOW IT WORKS (Infographic Timeline) */}
      {execution.is_section_visible !== false && (
        <section className="relative z-10 w-full py-24 md:py-32 bg-white dark:bg-slate-950 border-y border-slate-100 dark:border-slate-800 overflow-hidden">
          <div className="absolute top-0 right-1/2 w-4 md:w-px h-full bg-gradient-to-b from-transparent via-indigo-200 dark:via-indigo-800 to-transparent hidden md:block z-0 transform translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <Badge variant="outline" className="mb-4 bg-white dark:bg-slate-900 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 py-2 px-4 shadow-sm">
                {execution.badge}
              </Badge>
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                <Link href="/about" className="hover:text-indigo-600 transition-colors">{execution.heading}</Link>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
                {execution.subtext}
              </p>
            </div>

            <div className="flex flex-col gap-12 md:gap-24 relative max-w-5xl mx-auto">
              {[
                { id: '01', title: 'Deep Discovery', name: 'STRATEGY', align: 'left', desc: 'We align on your exact business goals, target audience metrics, and feature requirements during our kick-off architecture call.', icon: Search, color: 'text-indigo-500', bg: 'bg-indigo-50' },
                { id: '02', title: 'Figma Prototyping', name: 'DESIGN', align: 'right', desc: 'Crafting pixel-perfect, high-fidelity wireframes and interactive glassmorphism prototypes for your absolute approval.', icon: PenTool, color: 'text-purple-500', bg: 'bg-purple-50' },
                { id: '03', title: 'Agile Development', name: 'ENGINEERING', align: 'left', desc: 'Writing clean, scalable, strict TypeScript and building out robust Supabase database schemas the right way.', icon: Code, color: 'text-pink-500', bg: 'bg-pink-50' },
                { id: '04', title: 'Launch & Handoff', name: 'DELIVERY', align: 'right', desc: 'Rigorous GSAP QA testing, final approval cycles, and deploying on global Vercel edge networks for maximum speed.', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' }
              ].map((step, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 group ${step.align === 'right' ? 'md:flex-row-reverse' : ''}`}>
                  {/* Visual Graphic Side */}
                  <div className="w-full md:w-1/2 flex justify-center relative">
                    {/* Connecting node dot for desktop timeline */}
                    <div className={`hidden md:flex absolute top-1/2 -translate-y-1/2 ${step.align === 'left' ? '-right-8 translate-x-[calc(50%+1px)]' : '-left-8 -translate-x-[calc(50%+1px)]'} w-6 h-6 rounded-full border-4 border-white dark:border-slate-950 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)] z-20 group-hover:scale-125 transition-transform duration-500`}></div>

                    <div className="relative w-full max-w-sm aspect-[4/3] rounded-[2rem] bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 p-[1px] transform transition-all duration-700 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-indigo-500/20">
                      <div className="absolute inset-0 bg-white dark:bg-slate-900 rounded-[2rem] opacity-50 m-[1px]"></div>
                      <div className="relative h-full rounded-[2rem] overflow-hidden bg-white/40 dark:bg-slate-900/40 backdrop-blur-md flex items-center justify-center">
                        {/* Giant background number */}
                        <span className={`absolute -top-4 -right-4 text-[180px] font-black opacity-[0.03] dark:opacity-[0.05] leading-none ${step.color} transition-transform duration-700 group-hover:scale-110`}>{step.id}</span>

                        <div className={`w-20 h-20 rounded-[1.5rem] flex items-center justify-center shadow-lg ${step.bg} dark:bg-opacity-10 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 transform transition-transform duration-500 group-hover:scale-110`}>
                          <step.icon className={`w-10 h-10 ${step.color}`} />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Text Side */}
                  <div className={`w-full md:w-1/2 flex flex-col transition-all duration-700 group-hover:-translate-y-1 ${step.align === 'right' ? 'md:items-start md:text-left' : 'md:items-end md:text-right text-center md:text-right'}`}>
                    <div className={`flex items-center gap-3 mb-4 w-full justify-center ${step.align === 'right' ? 'md:justify-start' : 'md:justify-end'}`}>
                      {step.align === 'right' && <span className="w-8 h-px bg-slate-300 dark:bg-slate-700 hidden md:block"></span>}
                      <span className={`text-xs font-black tracking-widest uppercase ${step.color}`}>{step.name}</span>
                      {step.align === 'left' && <span className="w-8 h-px bg-slate-300 dark:bg-slate-700 hidden md:block"></span>}
                    </div>
                    <h3 className="font-heading text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white mb-4">
                      {step.title}
                    </h3>
                    <p className="text-[17px] text-slate-500 font-medium leading-relaxed max-w-md">
                      {step.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. PORTFOLIO / CASE STUDIES PREVIEW */}
      {case_studies_heading.is_section_visible !== false && (
        <section className="relative z-10 w-full py-24 md:py-32 px-6 lg:px-8 bg-[#0F172A] dark:bg-[#0F172A]">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="font-heading text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
                  <Link href="/case-studies" className="hover:text-indigo-400 transition-colors">{case_studies_heading.heading}</Link>
                </h2>
                <p className="text-lg text-slate-400 font-medium">
                  {case_studies_heading.subtext}
                </p>
              </div>
              <Button asChild variant="outline" className="text-white border-white/20 bg-transparent font-semibold hover:bg-white/10 hover:text-white rounded-xl h-12 px-6">
                <Link href="/case-studies">View All Work <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>

            <StackedCaseStudies caseStudies={caseStudies || []} />
          </div>
        </section>
      )}

      {/* 7. TEMPLATE KITS SHOP SECTION */}
      {templates_heading.is_section_visible !== false && (
        <TemplateKits templates={templates || []} heading={templates_heading.heading} subtext={templates_heading.subtext} />
      )}

      {/* 8. WHY CHOOSE US */}
      <section className="relative z-10 w-full py-24 md:py-32 px-6 lg:px-8 bg-slate-900 dark:bg-slate-950">
        <div className="max-w-6xl mx-auto flex flex-col md:grid md:grid-cols-3 gap-6">

          {/* Card 1 (Top Left/Middle, spanning 2 cols) - Darker with buttons */}
          <div className="col-span-1 md:col-span-2 flex flex-col justify-center bg-slate-800/50 dark:bg-slate-900/80 rounded-[2rem] p-8 lg:p-12 shadow-xl border border-slate-700 dark:border-slate-800 font-heading">
            <h2 className="text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
              Developed from scratch<br />for seamless online<br />functionality
            </h2>
            <p className="text-slate-300 dark:text-slate-400 font-medium text-[1.1rem] leading-relaxed max-w-lg mb-8">
              Using technology to make web experiences simpler, smarter, and more rewarding for your end users. We blend agency-level quality with freelance agility.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <Button asChild className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-8 h-14 md:py-6 font-semibold shadow-lg shadow-indigo-500/25 w-full sm:w-auto">
                <Link href="/contact">Get Started</Link>
              </Button>
              <Button asChild variant="outline" className="rounded-full px-8 h-14 md:py-6 font-semibold border-slate-600 dark:border-slate-700 hover:bg-slate-700 dark:hover:bg-slate-800 text-white bg-transparent w-full sm:w-auto">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </div>

          {/* Card 2 (Top Right, spanning 1 col) - Purple Solid */}
          <Link href="/services" className="col-span-1 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-[2rem] p-8 lg:p-10 shadow-xl shadow-indigo-500/10 flex flex-col justify-between group transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden block">
            <div className="w-12 h-12 rounded-full border border-white/20 bg-white/10 flex items-center justify-center mb-16 backdrop-blur-sm z-10 pointer-events-none">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div className="relative z-10 mt-auto pointer-events-none">
              <h3 className="font-heading text-2xl font-bold text-white mb-4">Build wealth with<br />extreme planning</h3>
              <p className="text-white/80 font-medium leading-relaxed text-[15px] mb-8">Every project has a built-in strategy process. We contribute to your absolute success from day one.</p>
              <div className="flex items-center text-white text-sm font-semibold group-hover:gap-2 transition-all">
                View More <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>

          {/* Card 3 (Bottom Left, spanning 1 col) - Indigo Solid with Circles */}
          <Link href="/services" className="col-span-1 bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2rem] p-8 lg:p-10 shadow-xl shadow-indigo-600/10 flex flex-col justify-between group transform hover:-translate-y-1 transition-all duration-300 relative overflow-hidden block">
            {/* Abstract Background Circles matching the reference */}
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/5 rounded-full blur-sm pointer-events-none"></div>
            <div className="absolute bottom-10 -right-4 w-32 h-32 bg-white/5 rounded-full blur-sm pointer-events-none"></div>

            <div className="w-12 h-12 rounded-full border border-white/20 bg-white/10 flex items-center justify-center mb-16 backdrop-blur-sm z-10 pointer-events-none">
              <Code className="w-5 h-5 text-white" />
            </div>
            <div className="relative z-10 mt-auto pointer-events-none">
              <h3 className="font-heading text-2xl font-bold text-white mb-4">Improved tech yields<br />greater value</h3>
              <p className="text-white/80 font-medium leading-relaxed text-[15px] mb-8">Strictly optimized Next.js frameworks ensure 100% lighthouse scores by default.</p>
              <div className="flex items-center gap-2 text-[14px] font-bold border border-white/30 rounded-full px-5 py-2 group-hover:bg-white/20 transition-colors w-fit text-white">
                View More <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          </Link>

          {/* Card 4 (Bottom Middle, spanning 1 col) - Darker */}
          <Link href="/services" className="col-span-1 bg-slate-800/50 dark:bg-slate-900/80 rounded-[2rem] p-8 lg:p-10 shadow-xl border border-slate-700 dark:border-slate-800 flex flex-col transform hover:-translate-y-1 transition-all duration-300 group block">
            <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center mb-12 pointer-events-none transition-transform group-hover:scale-110">
              <ShieldCheck className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="mt-auto pointer-events-none">
              <h3 className="font-heading text-[1.35rem] font-bold text-white mb-3 transition-colors group-hover:text-indigo-400">Real Time Problem Solution</h3>
              <p className="text-slate-300 dark:text-slate-400 font-medium leading-relaxed text-[15px]">Build your beautiful agency website with us that converts more visitors than any other website and the ability to interact.</p>
            </div>
          </Link>

          {/* Card 5 (Bottom Right, spanning 1 col) - Darker */}
          <Link href="/services" className="col-span-1 bg-slate-800/50 dark:bg-slate-900/80 rounded-[2rem] p-8 lg:p-10 shadow-xl border border-slate-700 dark:border-slate-800 flex flex-col transform hover:-translate-y-1 transition-all duration-300 group block">
            <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center mb-12 pointer-events-none transition-transform group-hover:scale-110">
              <BadgePercent className="w-5 h-5 text-purple-400" />
            </div>
            <div className="mt-auto pointer-events-none">
              <h3 className="font-heading text-[1.35rem] font-bold text-white mb-3 transition-colors group-hover:text-purple-400">Quick & Easy Transaction</h3>
              <p className="text-slate-300 dark:text-slate-400 font-medium leading-relaxed text-[15px]">Integrate stripe seamlessly for rapid, frictionless payments that users trust. High-converting flow out of the box.</p>
            </div>
          </Link>

        </div>
      </section>

      {/* 9. TESTIMONIALS */}
      {testimonials.is_section_visible !== false && (
        <TestimonialSlider />
      )}

      {/* 10. BLOG POSTS PREVIEW */}
      {blog_heading.is_section_visible !== false && (
        <section className="relative z-10 w-full py-24 bg-slate-50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-800">
          <div className="max-w-6xl mx-auto px-6 lg:px-8">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-heading text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                <Link href="/blog" className="hover:text-indigo-600 transition-colors">{blog_heading.heading}</Link>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
              {blogPosts && blogPosts.length > 0 ? blogPosts.map((post: any) => (
                <Link href={`/blog/${post.slug}`} key={post.id} className="bg-white dark:bg-slate-900 rounded-[2rem] p-4 pb-8 border border-white dark:border-slate-800 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.05)] flex flex-col group transition-transform hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-none duration-300 block">
                  <div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 rounded-[1.5rem] mb-6 overflow-hidden">
                    <Image src={post.featured_image || '/images/mockups/blog_corporate.png'} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-white/90 dark:bg-white text-indigo-600 text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-widest shadow-sm backdrop-blur-md">
                        {post.category || 'Article'}
                      </span>
                    </div>
                  </div>
                  <div className="px-4 flex flex-col flex-grow">
                    <h3 className="font-heading text-[1.4rem] font-bold text-slate-900 dark:text-white leading-snug mb-8 group-hover:text-indigo-600 transition-colors">
                      {post.title}
                    </h3>

                    <div className="mt-auto flex items-center justify-between pt-2">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden relative bg-slate-200 dark:bg-slate-700 shrink-0">
                          <Image src={'https://i.pravatar.cc/150'} alt={"Author"} fill unoptimized className="object-cover" />
                        </div>
                        <div>
                          <p className="text-[14px] font-bold text-slate-900 dark:text-white leading-tight mb-0.5">Agency Team</p>
                          <p className="text-[13px] text-slate-500 font-medium leading-tight">Author</p>
                        </div>
                      </div>

                      <div className="flex items-center text-slate-600 dark:text-slate-400 font-medium text-[13px] gap-1.5 shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                        <span>{post.reading_time_minutes || 5} min read</span>
                      </div>
                    </div>
                  </div>
                </Link>
              )) : (
                <div className="col-span-3 p-12 text-center text-slate-500 bg-white dark:bg-slate-900 rounded-3xl border border-dashed">
                  No articles published yet.
                </div>
              )}
            </div>
          </div>
        </section>
      )}


      {/* 11. FINAL CTA SECTION */}
      {cta_block.is_section_visible !== false && (
        <section className="relative z-10 w-full py-32 px-6 lg:px-8 text-center flex flex-col items-center justify-center overflow-hidden bg-white dark:bg-slate-950">
          {cta_block.bg_image && (
            <div className="absolute inset-0 z-0 opacity-10 dark:opacity-20 pointer-events-none">
              <Image src={cta_block.bg_image} alt="" fill className="object-cover" />
            </div>
          )}
          <div className="max-w-3xl mx-auto relative z-10">
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
              {cta_block.h2_line1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">{cta_block.h2_highlight}</span>
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 font-medium mb-12">
              {cta_block.subtext}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="h-16 px-10 text-lg font-semibold bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow-xl shadow-indigo-500/25 transition-all">
                <Link href={cta_block.primary_cta_link}>{cta_block.primary_cta_label}</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-16 px-10 text-lg font-semibold glass-card rounded-2xl">
                <Link href={cta_block.secondary_cta_link}>{cta_block.secondary_cta_label}</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

    </div>
  )
}
