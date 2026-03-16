import { createClient } from '@/lib/supabase/server'
import { PostEditor } from '@/components/admin/post-editor'
import { notFound } from 'next/navigation'

export default async function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const supabase = await createClient()

    const { data: post, error } = await supabase
        .from('blog_posts')
        .select('*')
        .eq('id', id)
        .single()

    if (error || !post) {
        return notFound()
    }

    return (
        <div className="flex-1 w-full max-w-5xl mx-auto space-y-6">
            <PostEditor initialData={post} />
        </div>
    )
}
