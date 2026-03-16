import { createClient } from '@/lib/supabase/server'
import { BlogLibrary } from '@/components/sections/blog-library'

export const metadata = {
    title: "Blog | Layoutory",
    description: "Read the latest news, design insights, and engineering tutorials from the Layoutory team.",
}

export const revalidate = 60

export default async function BlogPage() {
    const supabase = await createClient()

    // Fetch all published posts ordered by published_at DESC
    const { data: rawPosts } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('status', 'published')
        .order('published_at', { ascending: false })

    let posts = rawPosts || []

    if (posts.length > 0) {
        const authorIds = [...new Set(posts.map((p: any) => p.author_id).filter(Boolean))]
        if (authorIds.length > 0) {
            const { data: profiles } = await supabase.from('profiles').select('id, display_name, avatar_url, role').in('id', authorIds)
            const profileMap = (profiles || []).reduce((acc: any, pr: any) => {
                acc[pr.id] = pr
                return acc
            }, {})
            posts = posts.map((p: any) => ({
                ...p,
                author: profileMap[p.author_id] || { display_name: 'Agency Team' }
            }))
        }
    }

    // Dummy fallback if DB is empty
    const displayPosts = posts?.length ? posts : [
        {
            id: "blog-1",
            title: "The comprehensive guide to scaling high-performance React Applications",
            slug: "scaling-react-applications",
            featured_image: "/images/mockups/blog_corporate.png",
            excerpt: "Next.js 14 introduced sweeping changes to caching and server components. Here's how to modernize your stack without breaking things.",
            category: "Engineering",
            author: { display_name: "Darlene Robertson", avatar_url: "https://i.pravatar.cc/150?u=a042581f4e29026704d", role: "Senior Engineer" },
            published_at: new Date().toISOString(),
            reading_time_minutes: 12
        },
        {
            id: "blog-2",
            title: "Design Systems: The hidden costs of not having one",
            slug: "design-systems-hidden-costs",
            featured_image: "/images/mockups/hero_abstract.png",
            excerpt: "Why scaling your frontend team without a strict token schema results in thousands of lines of redundant CSS.",
            category: "Design",
            author: { display_name: "Eleanor Pena", avatar_url: "https://i.pravatar.cc/150?u=a042581f4e29026704d", role: "Lead Designer" },
            published_at: new Date().toISOString(),
            reading_time_minutes: 8
        },
        {
            id: "blog-3",
            title: "Migrating enterprise logic from REST to GraphQL",
            slug: "rest-to-graphql-migration",
            featured_image: "/images/mockups/blog_customer.png",
            excerpt: "A look at the networking architecture tweaks we make when moving massive payloads to modern GraphQL resolvers.",
            category: "Architecture",
            author: { display_name: "Guy Hawkins", avatar_url: "https://i.pravatar.cc/150?u=a042581f4e29026704d", role: "Backend Developer" },
            published_at: new Date().toISOString(),
            reading_time_minutes: 15
        },
        {
            id: "blog-4",
            title: "Building an accessible component library",
            slug: "accessible-component-library",
            featured_image: "/images/mockups/media_1.png",
            excerpt: "Ensuring WCAG 2.1 AA compliance doesn't mean sacrificing beautiful animations. Here's our workflow.",
            category: "Design",
            author: { display_name: "Darlene Robertson", avatar_url: "https://i.pravatar.cc/150?u=a042581f4e29026704d", role: "UI Engineer" },
            published_at: new Date(Date.now() - 86400000).toISOString(),
            reading_time_minutes: 6
        }
    ]

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-32 pb-24 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6">
                        Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Insights</span>
                    </h1>
                    <p className="text-xl font-medium text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                        Deep dives into modern web engineering, beautiful design patterns, and agency strategies.
                    </p>
                </div>

                <BlogLibrary posts={displayPosts} />
            </div>
        </div>
    )
}
