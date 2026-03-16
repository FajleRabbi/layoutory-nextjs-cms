import { createClient } from '@/lib/supabase/server'
import { EditorClient } from './editor-client'
import { notFound } from 'next/navigation'

// Pre-define minimal expected JSON shapes for easy editing based on layoutory layout
const DEFAULT_STRUCTURES: Record<string, any> = {
    'hero': {
        badge: "Premium Digital Agency & Template Studio",
        h1_line1: "Build digital products that",
        h1_highlight: "perform beautifully.",
        subtext: "We design and engineer high-performance web experiences and premium templates tailored for ambitious startups, creators, and enterprise brands.",
        primary_cta_label: "Get a Free Quote",
        primary_cta_link: "/contact",
        secondary_cta_label: "View Our Work",
        secondary_cta_link: "/case-studies",
        hero_image: ""
    },
    'trust_bar': {
        heading: "Trusted by 100+ Brands"
    },
    'features': {
        badge: "WHAT SETS US APART",
        heading: "Features",
        subtext: "We provide all the advantages that can simplify your digital presence and scaling operations without any further requirements."
    },
    'case_studies_heading': {
        heading: "Featured Case Studies.",
        subtext: "Explore how we transformed complex technical problems into elegant user experiences."
    },
    'templates_heading': {
        heading: "Premium Template Kits.",
        subtext: "Accelerate your launch with production-ready designs."
    },
    'blog_heading': {
        heading: "More blogs & articles"
    },
    'cta_block': {
        h2_line1: "Ready to build something",
        h2_highlight: "incredible?",
        subtext: "Tell us about your project requirements and let's craft a digital strategy.",
        primary_cta_label: "Start a Project",
        primary_cta_link: "/contact",
        secondary_cta_label: "Browse Templates",
        secondary_cta_link: "/templates",
        bg_image: ""
    },
    'execution': {
        badge: "Our Execution Model",
        heading: "A highly engineered process.",
        subtext: "No guessing. Clear milestones, flawless execution, and strictly typed standards."
    },
    'testimonials': {
        is_section_visible: true
    }
}

export default async function EditSectionPage({ params }: { params: Promise<{ section: string }> }) {
    const supabase = await createClient()
    const { section } = await params

    if (!DEFAULT_STRUCTURES[section as keyof typeof DEFAULT_STRUCTURES]) {
        notFound()
    }

    const { data: pageContent, error } = await supabase
        .from('page_content')
        .select('content')
        .eq('section_key', section)
        .single()

    const initialData = pageContent?.content || DEFAULT_STRUCTURES[section as keyof typeof DEFAULT_STRUCTURES]

    return (
        <EditorClient 
            sectionKey={section} 
            initialData={initialData} 
            defaultStructure={DEFAULT_STRUCTURES[section as keyof typeof DEFAULT_STRUCTURES]} 
        />
    )
}
