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

interface PageFormProps {
    initialData?: {
        id?: string
        title?: string
        slug?: string
        content?: string
        status?: 'draft' | 'published' | 'archived'
        meta_title?: string
        meta_description?: string
        cover_image?: string
    }
}

export function PageEditor({ initialData }: PageFormProps) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        title: initialData?.title || '',
        slug: initialData?.slug || '',
        content: initialData?.content || '',
        status: initialData?.status || 'draft',
        meta_title: initialData?.meta_title || '',
        meta_description: initialData?.meta_description || '',
        cover_image: initialData?.cover_image || '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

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

            const pagePayload = {
                title: formData.title,
                slug: formData.slug,
                content: formData.content,
                status: saveStatus,
                meta_title: formData.meta_title,
                meta_description: formData.meta_description,
                cover_image: formData.cover_image,
                author_id: user.id,
                ...(saveStatus === 'published' ? { published_at: new Date().toISOString() } : {})
            }

            let result

            if (initialData?.id) {
                result = await supabase
                    .from('pages')
                    .update(pagePayload)
                    .eq('id', initialData.id)
            } else {
                result = await supabase
                    .from('pages')
                    .insert([pagePayload])
                    .select()
                    .single()
            }

            if (result?.error) throw result.error

            toast.success(isDraft ? 'Draft saved successfully!' : 'Page published successfully!')

            if (!initialData?.id && result?.data) {
                router.push(`/admin/pages/${result.data.id}`)
            } else {
                router.refresh()
            }
        } catch (error: any) {
            console.error('Save error:', error)
            toast.error(error.message || 'Failed to save page')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-6">
            <div className="flex items-center justify-between sticky top-[60px] z-20 py-4 bg-background/80 backdrop-blur border-b mb-6 border-border/40">
                <div className="flex items-center gap-4">
                    <Button type="button" variant="outline" size="icon" asChild>
                        <Link href="/admin/pages"><ArrowLeft className="h-4 w-4" /></Link>
                    </Button>
                    <h1 className="text-2xl font-bold tracking-tight">
                        {initialData?.id ? 'Edit Page' : 'Create New Page'}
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
                            <CardTitle>Page Content</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Title</Label>
                                <Input
                                    id="title"
                                    name="title"
                                    placeholder="Enter page title"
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
                                    placeholder="page-url-slug"
                                    value={formData.slug}
                                    onChange={handleChange}
                                    required
                                />
                                <p className="text-[0.8rem] text-muted-foreground">
                                    The unique URL path for this page.
                                </p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="cover_image">Cover Image URL</Label>
                                <Input
                                    id="cover_image"
                                    name="cover_image"
                                    placeholder="https://example.com/image.jpg"
                                    value={formData.cover_image}
                                    onChange={handleChange}
                                />
                                <p className="text-[0.8rem] text-muted-foreground">
                                    Temporary: Paste an external image URL. Will connect to Media Library in Phase 4.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>SEO Settings</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="meta_title">Meta Title</Label>
                                <Input
                                    id="meta_title"
                                    name="meta_title"
                                    placeholder="SEO Title (Optional)"
                                    value={formData.meta_title}
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="meta_description">Meta Description</Label>
                                <Textarea
                                    id="meta_description"
                                    name="meta_description"
                                    placeholder="SEO Description (Optional)"
                                    value={formData.meta_description}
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
