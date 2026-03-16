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
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Loader2, Plus, Edit2, Trash2, X, Image as ImageIcon, Download } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'
import Image from 'next/image'
import { ImagePicker } from '@/components/admin/image-picker'

const defaultFormData = {
    id: '',
    name: '',
    slug: '',
    description: '',
    preview_image: '',
    category: 'Agency', // e.g. Agency, Portfolio, SaaS, eCommerce
    download_url: '',
    is_free: true,
    status: 'draft'
}

export default function TemplatesAdminPage() {
    const supabase = createClient()
    const [templates, setTemplates] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    // Form States
    const [formData, setFormData] = useState(defaultFormData)
    const [whatsIncluded, setWhatsIncluded] = useState<string[]>([])
    const [newInclude, setNewInclude] = useState('')
    const [screenshots, setScreenshots] = useState<string[]>([])
    const [newScreenshot, setNewScreenshot] = useState('')

    const fetchTemplates = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('templates')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            toast.error('Failed to load templates')
            console.error(error)
        } else {
            setTemplates(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchTemplates()
    }, [])

    const handleOpenDialog = (template?: any) => {
        if (template) {
            setFormData({
                id: template.id,
                name: template.name,
                slug: template.slug,
                description: template.description || '',
                preview_image: template.preview_image || '',
                category: template.category || 'Agency',
                download_url: template.download_url || '',
                is_free: template.is_free,
                status: template.status
            })
            setWhatsIncluded(template.whats_included || [])
            setScreenshots(template.screenshots || [])
        } else {
            setFormData(defaultFormData)
            setWhatsIncluded([])
            setScreenshots([])
        }
        setIsDialogOpen(true)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (name === 'name' && !formData.id && !formData.slug) {
            setFormData(prev => ({
                ...prev,
                slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
            }))
        }
    }

    // What's Included Logic
    const addInclude = () => {
        if (!newInclude.trim()) return
        setWhatsIncluded([...whatsIncluded, newInclude.trim()])
        setNewInclude('')
    }
    const removeInclude = (index: number) => {
        setWhatsIncluded(whatsIncluded.filter((_, i) => i !== index))
    }

    // Screenshots Logic
    const addScreenshot = () => {
        if (!newScreenshot.trim()) return
        setScreenshots([...screenshots, newScreenshot.trim()])
        setNewScreenshot('')
    }
    const removeScreenshot = (index: number) => {
        setScreenshots(screenshots.filter((_, i) => i !== index))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)

        const payload = {
            name: formData.name,
            slug: formData.slug,
            description: formData.description,
            preview_image: formData.preview_image,
            category: formData.category,
            download_url: formData.download_url,
            is_free: formData.is_free,
            status: formData.status,
            whats_included: whatsIncluded,
            screenshots
        }

        try {
            if (formData.id) {
                const { error } = await supabase.from('templates').update(payload).eq('id', formData.id)
                if (error) throw error
                toast.success('Template updated successfully')
            } else {
                const { error } = await supabase.from('templates').insert([payload])
                if (error) throw error
                toast.success('Template created successfully')
            }
            setIsDialogOpen(false)
            fetchTemplates()
        } catch (error: any) {
            toast.error(error.message || 'Error saving template')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete ${name}?`)) return
        try {
            const { error } = await supabase.from('templates').delete().eq('id', id)
            if (error) throw error
            toast.success('Template deleted')
            fetchTemplates()
        } catch (error: any) {
            toast.error('Failed to delete template')
        }
    }

    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Templates</h1>
                    <p className="text-muted-foreground mt-2">Manage your downloadable template kits.</p>
                </div>

                <Button className="gap-2" onClick={() => handleOpenDialog()}>
                    <Plus className="h-4 w-4" />
                    New Template
                </Button>
            </div>

            <Card className="flex-1">
                <CardHeader>
                    <CardTitle>Template Kits</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : templates.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed bg-muted/20">
                            <h3 className="font-semibold text-lg">No templates found</h3>
                            <p className="text-sm text-muted-foreground mt-1 mb-4">Upload a ZIP and create your first template.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Preview</TableHead>
                                    <TableHead>Template Name</TableHead>
                                    <TableHead>Category</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {templates.map((template) => (
                                    <TableRow key={template.id}>
                                        <TableCell>
                                            {template.preview_image ? (
                                                <div className="relative h-12 w-16 rounded overflow-hidden border">
                                                    <Image src={template.preview_image} alt="" fill className="object-cover" />
                                                </div>
                                            ) : (
                                                <div className="h-12 w-16 bg-muted rounded flex items-center justify-center border">
                                                    <ImageIcon className="h-4 w-4 text-muted-foreground/50" />
                                                </div>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium text-base">{template.name}</div>
                                            <div className="text-xs font-mono text-muted-foreground truncate max-w-[200px] mt-1" title={template.download_url}>
                                                {template.download_url ? <span className="flex items-center gap-1 text-primary"><Download className="h-3 w-3" /> Ready</span> : <span className="text-destructive">Missing ZIP URL</span>}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline">{template.category}</Badge>
                                        </TableCell>
                                        <TableCell>
                                            {template.is_free ? <Badge className="bg-green-500 hover:bg-green-600">FREE</Badge> : <Badge variant="secondary">PAID</Badge>}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={template.status === 'published' ? 'default' : 'secondary'}>
                                                {template.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(template)}>
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(template.id, template.name)}>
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
                        <DialogTitle>{formData.id ? 'Edit Template' : 'Create Template'}</DialogTitle>
                        <DialogDescription>Add digital downloads to your portfolio platform.</DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-1 p-6">
                        <form id="template-form" onSubmit={handleSubmit} className="space-y-8 pb-8">

                            {/* General */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Information & File</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Template Name</Label>
                                        <Input name="name" value={formData.name} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Slug</Label>
                                        <Input name="slug" value={formData.slug} onChange={handleChange} required />
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-4">
                                    <div className="space-y-2">
                                        <Label>Category</Label>
                                        <Select value={formData.category} onValueChange={(v) => setFormData(p => ({ ...p, category: v }))}>
                                            <SelectTrigger><SelectValue /></SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="Agency">Agency</SelectItem>
                                                <SelectItem value="Portfolio">Portfolio</SelectItem>
                                                <SelectItem value="SaaS">SaaS</SelectItem>
                                                <SelectItem value="eCommerce">eCommerce</SelectItem>
                                            </SelectContent>
                                        </Select>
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
                                    <div className="space-y-2 flex flex-col justify-center pt-6">
                                        <div className="flex items-center space-x-2">
                                            <Switch
                                                id="is_free"
                                                checked={formData.is_free}
                                                onCheckedChange={(c) => setFormData(p => ({ ...p, is_free: c }))}
                                            />
                                            <Label htmlFor="is_free" className="font-semibold text-green-600">Free Download</Label>
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-1">Per PRD, all MVP templates must be free.</p>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <Label>Description</Label>
                                    <Textarea name="description" value={formData.description} onChange={handleChange} rows={4} />
                                </div>

                                <div className="space-y-2 pt-4">
                                    <Label className="text-primary font-bold">Download File URL (*.zip)</Label>
                                    <Input name="download_url" placeholder="https://..." value={formData.download_url} onChange={handleChange} required />
                                    <p className="text-xs text-muted-foreground">URL to the secure file in your Supabase Media bucket.</p>
                                </div>
                            </div>

                            {/* What's Included */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">What's Included List</h3>
                                <div className="flex gap-2">
                                    <Input
                                        value={newInclude}
                                        onChange={(e) => setNewInclude(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addInclude(); } }}
                                        placeholder="e.g. 5x Homepage Layouts"
                                    />
                                    <Button type="button" variant="secondary" onClick={addInclude}>Add</Button>
                                </div>
                                {whatsIncluded.length > 0 && (
                                    <div className="flex flex-col gap-2 bg-muted/10 p-4 border rounded-md">
                                        {whatsIncluded.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between bg-background border px-3 py-2 rounded-md shadow-sm">
                                                <span className="text-sm font-medium">{item}</span>
                                                <Button type="button" variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeInclude(idx)}>
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Images */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Images</h3>

                                <div className="space-y-2">
                                    <Label>Main Preview Image</Label>
                                    <ImagePicker 
                                        value={formData.preview_image || ''} 
                                        onChange={(url) => setFormData(p => ({ ...p, preview_image: url }))} 
                                        label="Select Preview"
                                    />
                                </div>

                                <div className="space-y-2 pt-4">
                                    <Label>Screenshots Gallery</Label>
                                    <div className="flex gap-2 w-full">
                                        <div className="flex-1">
                                            <ImagePicker 
                                                value={newScreenshot} 
                                                onChange={(url) => setNewScreenshot(url)} 
                                                label="Select Screenshot"
                                            />
                                        </div>
                                        <Button type="button" variant="secondary" onClick={addScreenshot} disabled={!newScreenshot} className="shrink-0 mt-auto mb-1">
                                            Add Screenshot
                                        </Button>
                                    </div>
                                </div>

                                {screenshots.length > 0 && (
                                    <div className="grid grid-cols-3 md:grid-cols-4 gap-4 mt-4">
                                        {screenshots.map((url, idx) => (
                                            <div key={idx} className="relative aspect-video bg-muted rounded-md overflow-hidden group border">
                                                <Image src={url} alt={`Screenshot ${idx}`} fill className="object-cover" />
                                                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                    <Button type="button" variant="destructive" size="icon" onClick={() => removeScreenshot(idx)}>
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                        </form>
                    </ScrollArea>

                    <DialogFooter className="p-6 pt-4 border-t bg-background">
                        <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)} disabled={submitting}>Cancel</Button>
                        <Button type="submit" form="template-form" disabled={submitting}>
                            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {formData.id ? 'Save Changes' : 'Publish Template'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
