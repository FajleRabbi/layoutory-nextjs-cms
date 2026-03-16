'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Loader2, Plus, Edit2, Trash2, X, Image as ImageIcon } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import Image from 'next/image'
import { ImagePicker } from '@/components/admin/image-picker'

interface ResultMetric {
    metric: string;
    value: string;
    description: string;
}

const defaultFormData = {
    id: '',
    title: '',
    slug: '',
    featured_image: '',
    industry: '',
    client_type: '',
    overview: '',
    challenge: '',
    strategy: '',
    execution: '',
    testimonial_quote: '',
    testimonial_name: '',
    testimonial_role: '',
    seo_title: '',
    seo_description: '',
    status: 'draft'
}

export default function CaseStudiesAdminPage() {
    const supabase = createClient()
    const [caseStudies, setCaseStudies] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    // Form States
    const [formData, setFormData] = useState(defaultFormData)
    const [results, setResults] = useState<ResultMetric[]>([])
    const [gallery, setGallery] = useState<string[]>([])
    const [newGalleryUrl, setNewGalleryUrl] = useState('')

    const fetchCaseStudies = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('case_studies')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            toast.error('Failed to load case studies')
            console.error(error)
        } else {
            setCaseStudies(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchCaseStudies()
    }, [])

    const handleOpenDialog = (study?: any) => {
        if (study) {
            setFormData({
                id: study.id,
                title: study.title,
                slug: study.slug,
                featured_image: study.featured_image || '',
                industry: study.industry || '',
                client_type: study.client_type || '',
                overview: study.overview || '',
                challenge: study.challenge || '',
                strategy: study.strategy || '',
                execution: study.execution || '',
                testimonial_quote: study.testimonial_quote || '',
                testimonial_name: study.testimonial_name || '',
                testimonial_role: study.testimonial_role || '',
                seo_title: study.seo_title || '',
                seo_description: study.seo_description || '',
                status: study.status
            })
            setResults(study.results || [])
            setGallery(study.gallery || [])
        } else {
            setFormData(defaultFormData)
            setResults([])
            setGallery([])
        }
        setIsDialogOpen(true)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (name === 'title' && !formData.id && !formData.slug) {
            setFormData(prev => ({
                ...prev,
                slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
            }))
        }
    }

    // Results Metrics Logic
    const addResult = () => {
        setResults([...results, { metric: '', value: '', description: '' }])
    }
    const updateResult = (index: number, field: keyof ResultMetric, value: string) => {
        const updated = [...results]
        updated[index] = { ...updated[index], [field]: value }
        setResults(updated)
    }
    const removeResult = (index: number) => {
        setResults(results.filter((_, i) => i !== index))
    }

    // Gallery Logic
    const addGalleryItem = () => {
        if (!newGalleryUrl.trim()) return
        setGallery([...gallery, newGalleryUrl.trim()])
        setNewGalleryUrl('')
    }
    const removeGalleryItem = (index: number) => {
        setGallery(gallery.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)

        const payload = {
            title: formData.title,
            slug: formData.slug,
            featured_image: formData.featured_image,
            industry: formData.industry,
            client_type: formData.client_type,
            overview: formData.overview,
            challenge: formData.challenge,
            strategy: formData.strategy,
            execution: formData.execution,
            testimonial_quote: formData.testimonial_quote,
            testimonial_name: formData.testimonial_name,
            testimonial_role: formData.testimonial_role,
            seo_title: formData.seo_title,
            seo_description: formData.seo_description,
            status: formData.status,
            results,
            gallery,
            published_at: formData.status === 'published' && (!formData.id || caseStudies.find(c => c.id === formData.id)?.status === 'draft') ? new Date().toISOString() : undefined
        }

        try {
            if (formData.id) {
                const { error } = await supabase.from('case_studies').update(payload).eq('id', formData.id)
                if (error) throw error
                toast.success('Case study updated successfully')
            } else {
                const { error } = await supabase.from('case_studies').insert([payload])
                if (error) throw error
                toast.success('Case study created successfully')
            }
            setIsDialogOpen(false)
            fetchCaseStudies()
        } catch (error: any) {
            toast.error(error.message || 'Error saving case study')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Are you sure you want to delete ${title}?`)) return
        try {
            const { error } = await supabase.from('case_studies').delete().eq('id', id)
            if (error) throw error
            toast.success('Case study deleted')
            fetchCaseStudies()
        } catch (error: any) {
            toast.error('Failed to delete case study')
        }
    }

    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Case Studies</h1>
                    <p className="text-muted-foreground mt-2">Manage portfolio entries and success stories.</p>
                </div>

                <Button className="gap-2" onClick={() => handleOpenDialog()}>
                    <Plus className="h-4 w-4" />
                    New Case Study
                </Button>
            </div>

            <Card className="flex-1">
                <CardHeader>
                    <CardTitle>Portfolio Entries</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : caseStudies.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed bg-muted/20">
                            <h3 className="font-semibold text-lg">No case studies found</h3>
                            <p className="text-sm text-muted-foreground mt-1 mb-4">You haven't added any case studies yet.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Preview</TableHead>
                                    <TableHead>Title</TableHead>
                                    <TableHead>Industry / Client</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {caseStudies.map((study) => (
                                    <TableRow key={study.id}>
                                        <TableCell>
                                            {study.featured_image ? (
                                                <div className="relative h-10 w-16 rounded overflow-hidden">
                                                    <Image src={study.featured_image} alt="" fill className="object-cover" />
                                                </div>
                                            ) : (
                                                <div className="h-10 w-16 bg-muted rounded flex items-center justify-center">
                                                    <ImageIcon className="h-4 w-4 text-muted-foreground/50" />
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium">{study.title}</div>
                                            <div className="text-xs text-muted-foreground">/{study.slug}</div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="text-sm flex gap-2 items-center">
                                                <Badge variant="outline">{study.industry}</Badge>
                                                <span className="text-muted-foreground">•</span>
                                                <span className="text-muted-foreground text-xs">{study.client_type}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={study.status === 'published' ? 'default' : 'secondary'}>
                                                {study.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(study)}>
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(study.id, study.title)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col p-0 gap-0">
                    <DialogHeader className="p-6 pb-4 border-b">
                        <DialogTitle>{formData.id ? 'Edit Case Study' : 'Create Case Study'}</DialogTitle>
                        <DialogDescription>Showcase your agency's successful projects and measurable results.</DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-1 p-6">
                        <form id="study-form" onSubmit={handleSubmit} className="space-y-8 pb-8">

                            {/* General */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Meta & Identity</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Title</Label>
                                        <Input name="title" value={formData.title} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Slug</Label>
                                        <Input name="slug" value={formData.slug} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Industry</Label>
                                        <Input name="industry" placeholder="e.g. SaaS, eCommerce" value={formData.industry} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Client Type</Label>
                                        <Input name="client_type" placeholder="e.g. Startup, Enterprise" value={formData.client_type} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Status</Label>
                                        <Select value={formData.status} onValueChange={(v) => setFormData(p => ({ ...p, status: v }))}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="draft">Draft</SelectItem>
                                                <SelectItem value="published">Published</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Featured Image (Supabase Media Link)</Label>
                                    <ImagePicker 
                                        value={formData.featured_image || ''} 
                                        onChange={(url) => setFormData(p => ({ ...p, featured_image: url }))} 
                                    />
                                </div>
                            </div>

                            {/* Content Breakdown */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">The Story</h3>
                                <div className="space-y-2">
                                    <Label>Overview</Label>
                                    <Textarea name="overview" value={formData.overview} onChange={handleChange} rows={3} placeholder="High-level summary of the project..." />
                                </div>
                                <div className="space-y-2">
                                    <Label>The Challenge</Label>
                                    <Textarea name="challenge" value={formData.challenge} onChange={handleChange} rows={3} placeholder="What problems were they facing?" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Our Strategy</Label>
                                    <Textarea name="strategy" value={formData.strategy} onChange={handleChange} rows={3} placeholder="How did we approach it?" />
                                </div>
                                <div className="space-y-2">
                                    <Label>Execution & Impact</Label>
                                    <Textarea name="execution" value={formData.execution} onChange={handleChange} rows={4} placeholder="What did we actually build and deliver?" />
                                </div>
                            </div>

                            {/* Results Metrics */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Measurable Results</h3>
                                <div className="space-y-4">
                                    {results.map((res, idx) => (
                                        <Card key={idx} className="relative group">
                                            <Button type="button" variant="destructive" size="icon" className="absolute -top-3 -right-3 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeResult(idx)}>
                                                <X className="h-3 w-3" />
                                            </Button>
                                            <CardContent className="p-4 grid grid-cols-3 gap-4">
                                                <div className="space-y-2">
                                                    <Label className="text-xs text-muted-foreground">Metric Label</Label>
                                                    <Input placeholder="e.g. Conversion Rate" value={res.metric} onChange={(e) => updateResult(idx, 'metric', e.target.value)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-xs text-muted-foreground">Data Value</Label>
                                                    <Input placeholder="e.g. +240%" className="text-primary font-bold" value={res.value} onChange={(e) => updateResult(idx, 'value', e.target.value)} />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label className="text-xs text-muted-foreground">Description (optional)</Label>
                                                    <Input placeholder="e.g. MoM growth" value={res.description} onChange={(e) => updateResult(idx, 'description', e.target.value)} />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                    <Button type="button" variant="outline" className="w-full border-dashed" onClick={addResult}>
                                        <Plus className="h-4 w-4 mr-2" /> Add Result Metric
                                    </Button>
                                </div>
                            </div>

                            {/* Testimonial */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Client Testimonial</h3>
                                <div className="space-y-2">
                                    <Label>Testimonial Quote</Label>
                                    <Textarea name="testimonial_quote" value={formData.testimonial_quote} onChange={handleChange} rows={3} placeholder='"Working with Layoutory was game-changing..."' />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Client Name</Label>
                                        <Input name="testimonial_name" placeholder="John Doe" value={formData.testimonial_name} onChange={handleChange} />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Client Role & Company</Label>
                                        <Input name="testimonial_role" placeholder="CEO at TechCorp" value={formData.testimonial_role} onChange={handleChange} />
                                    </div>
                                </div>
                            </div>

                            {/* Gallery */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Project Gallery (URLs)</h3>
                                <div className="flex gap-2 w-full">
                                    <div className="flex-1">
                                        <ImagePicker 
                                            value={newGalleryUrl} 
                                            onChange={(url) => setNewGalleryUrl(url)} 
                                            label="Select Gallery Image"
                                        />
                                    </div>
                                    <Button type="button" variant="secondary" onClick={addGalleryItem} disabled={!newGalleryUrl} className="shrink-0 mt-auto mb-1">
                                        Add to Gallery
                                    </Button>
                                </div>
                                {gallery.length > 0 && (
                                    <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mt-4">
                                        {gallery.map((url, idx) => (
                                            <div key={idx} className="relative aspect-video bg-muted rounded-md overflow-hidden group border">
                                                <Image src={url} alt={`Gallery image ${idx}`} fill className="object-cover" />
                                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <Button type="button" variant="destructive" size="icon" onClick={() => removeGalleryItem(idx)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* SEO */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">SEO Context</h3>
                                <div className="space-y-2">
                                    <Label>SEO Title</Label>
                                    <Input name="seo_title" value={formData.seo_title} onChange={handleChange} />
                                </div>
                                <div className="space-y-2">
                                    <Label>SEO Description</Label>
                                    <Textarea name="seo_description" value={formData.seo_description} onChange={handleChange} rows={2} />
                                </div>
                            </div>

                        </form>
                    </ScrollArea>

                    <DialogFooter className="p-6 pt-4 border-t bg-background">
                        <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} disabled={submitting}>Cancel</Button>
                        <Button type="submit" form="study-form" disabled={submitting}>
                            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {formData.id ? 'Save Changes' : 'Publish Case Study'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
