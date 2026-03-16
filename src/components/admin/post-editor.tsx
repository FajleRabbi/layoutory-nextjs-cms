'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ContentEditor } from '@/components/editor/tiptap'
import { Loader2, Save, ArrowLeft } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { toast } from 'sonner'
import Link from 'next/link'
import { ImagePicker } from '@/components/admin/image-picker'

interface PostFormProps {
    initialData?: {
        id?: string
        title?: string
        slug?: string
        content?: string
        excerpt?: string
        status?: 'draft' | 'published' | 'archived'
        seo_title?: string
        seo_description?: string
        featured_image?: string
    }
}

export function PostEditor({ initialData }: PostFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        slug: initialData?.slug || '',
        content: initialData?.content || '',
        excerpt: initialData?.excerpt || '',
        status: initialData?.status || 'draft',
        seo_title: initialData?.seo_title || '',
        seo_description: initialData?.seo_description || '',
        featured_image: initialData?.featured_image || '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        // Auto-generate slug from title if it's a new post and slug is empty
        if (name === 'title' && !initialData?.id && !formData.slug) {
            setFormData(prev => ({
                ...prev,
                slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
            }))
        }
    }

    const handleContentChange = (content: string) => {
        setFormData(prev => ({ ...prev, content }))
    }

    const handleSubmit = async (e: React.FormEvent, isDraft = false) => {
        e.preventDefault()
        setLoading(true)

        const saveStatus = isDraft ? 'draft' : 'published'

        try {
            const supabase = createClient()
            const { data: { user } } = await supabase.auth.getUser()

            if (!user) throw new Error('Not authenticated')

            const postPayload = {
                title: formData.title,
                slug: formData.slug,
                content: formData.content,
                excerpt: formData.excerpt,
                status: saveStatus,
                seo_title: formData.seo_title,
                seo_description: formData.seo_description,
                featured_image: formData.featured_image,
                author_id: user.id,
                ...(saveStatus === 'published' ? { published_at: new Date().toISOString() } : {})
            }

            let result

            if (initialData?.id) {
                // Update
                result = await supabase
                    .from('blog_posts')
                    .update(postPayload)
                    .eq('id', initialData.id)
            } else {
                // Insert
                result = await supabase
                    .from('blog_posts')
                    .insert([postPayload])
                    .select()
                    .single()
            }

            if (result?.error) throw result.error

            toast.success(isDraft ? 'Draft saved successfully!' : 'Post published successfully!')

            if (!initialData?.id && result?.data) {
                router.push(`/admin/blog/${result.data.id}`)
            } else {
                router.refresh()
            }
        } catch (error: any) {
            console.error('Save error:', error)
            toast.error(error.message || 'Failed to save post')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
            <div className="flex items-center justify-between sticky top-[60px] z-20 py-4 bg-background/80 backdrop-blur border-b mb-6 border-border/40">
                <div className="flex items-center gap-4">
                    <Button type="button" variant="outline" size="icon" asChild>
                        <Link href="/admin/blog"><ArrowLeft className="h-4 w-4" /></Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {initialData?.id ? 'Edit Post' : 'Create New Post'}
                    </h1>
                </div>
                <div className="flex items-center gap-2">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={(e) => handleSubmit(e, true)}
                        disabled={loading}
                    >
                        Save Draft
                    </Button>
                    <Button type="submit" disabled={loading} className="gap-2">
                        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                        <Save className="h-4 w-4" />
                        Publish
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Post Content</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="Enter post title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    required
                                    className="text-lg font-semibold"
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="content">Content</Label>
                                <ContentEditor
                                    value={formData.content}
                                    onChange={handleContentChange}
                                    disabled={loading}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Excerpt</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Textarea
                                id="excerpt"
                                name="excerpt"
                                placeholder="A brief summary of the post..."
                                value={formData.excerpt}
                                onChange={handleChange}
                                rows={3}
                            />
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Publishing</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="slug">URL Slug</Label>
                                <Input
                                    id="slug"
                                    name="slug"
                                    placeholder="post-url-slug"
                                    value={formData.slug}
                                    onChange={handleChange}
                                    required
                                />
                                <p className="text-[0.8rem] text-muted-foreground">
                                    The unique URL path for this post.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="featured_image">Cover Image</Label>
                                <ImagePicker
                                    value={formData.featured_image || ''}
                                    onChange={(url) => setFormData(p => ({ ...p, featured_image: url }))}
                                    label="Select Cover Image"
                                />
                                <p className="text-[0.8rem] text-muted-foreground">
                                    Choose an image from your Media Library.
                                </p>
                            </div>

                            {/* In a complete app, we'd add Category dropdown here */}
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>SEO Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="seo_title">Meta Title</Label>
                                <Input
                                    id="seo_title"
                                    name="seo_title"
                                    placeholder="SEO Title (Optional)"
                                    value={formData.seo_title}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="seo_description">Meta Description</Label>
                                <Textarea
                                    id="seo_description"
                                    name="seo_description"
                                    placeholder="SEO Description (Optional)"
                                    value={formData.seo_description}
                                    onChange={handleChange}
                                    rows={4}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    )
}
