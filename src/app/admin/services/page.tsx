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
import { Loader2, Plus, Edit2, Trash2, ArrowUpDown, X } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { ScrollArea } from '@/components/ui/scroll-area'

interface Step {
    step: number;
    title: string;
    description: string;
}

const defaultFormData = {
    id: '',
    title: '',
    slug: '',
    icon: '',
    short_description: '',
    overview: '',
    seo_title: '',
    seo_description: '',
    order_index: 0,
    status: 'draft'
}

export default function ServicesAdminPage() {
    const supabase = createClient()
    const [services, setServices] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    // Form States
    const [formData, setFormData] = useState(defaultFormData)
    const [deliverables, setDeliverables] = useState<string[]>([])
    const [newDeliverable, setNewDeliverable] = useState('')
    const [processSteps, setProcessSteps] = useState<Step[]>([])

    const fetchServices = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('services')
            .select('*')
            .order('order_index', { ascending: true })

        if (error) {
            toast.error('Failed to load services')
            console.error(error)
        } else {
            setServices(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchServices()
    }, [])

    const handleOpenDialog = (service?: any) => {
        if (service) {
            setFormData({
                id: service.id,
                title: service.title,
                slug: service.slug,
                icon: service.icon || '',
                short_description: service.short_description || '',
                overview: service.overview || '',
                seo_title: service.seo_title || '',
                seo_description: service.seo_description || '',
                order_index: service.order_index,
                status: service.status
            })
            setDeliverables(service.deliverables || [])
            setProcessSteps(service.process_steps || [])
        } else {
            setFormData(defaultFormData)
            setDeliverables([])
            setProcessSteps([])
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

    // Deliverables Logic
    const addDeliverable = () => {
        if (!newDeliverable.trim()) return
        setDeliverables([...deliverables, newDeliverable.trim()])
        setNewDeliverable('')
    }
    const removeDeliverable = (index: number) => {
        setDeliverables(deliverables.filter((_, i) => i !== index))
    }

    // Process Steps Logic
    const addProcessStep = () => {
        const newStepNum = processSteps.length + 1
        setProcessSteps([...processSteps, { step: newStepNum, title: '', description: '' }])
    }
    const updateProcessStep = (index: number, field: keyof Step, value: string) => {
        const updated = [...processSteps]
        updated[index] = { ...updated[index], [field]: value }
        setProcessSteps(updated)
    }
    const removeProcessStep = (index: number) => {
        const updated = processSteps.filter((_, i) => i !== index)
        // renumber
        const renumbered = updated.map((step, i) => ({ ...step, step: i + 1 }))
        setProcessSteps(renumbered)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)

        const payload = {
            title: formData.title,
            slug: formData.slug,
            icon: formData.icon,
            short_description: formData.short_description,
            overview: formData.overview,
            seo_title: formData.seo_title,
            seo_description: formData.seo_description,
            order_index: parseInt(String(formData.order_index)) || 0,
            status: formData.status,
            deliverables,
            process_steps: processSteps
        }

        try {
            if (formData.id) {
                const { error } = await supabase.from('services').update(payload).eq('id', formData.id)
                if (error) throw error
                toast.success('Service updated successfully')
            } else {
                const { error } = await supabase.from('services').insert([payload])
                if (error) throw error
                toast.success('Service created successfully')
            }
            setIsDialogOpen(false)
            fetchServices()
        } catch (error: any) {
            toast.error(error.message || 'Error saving service')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id: string, title: string) => {
        if (!confirm(`Are you sure you want to delete ${title}?`)) return
        try {
            const { error } = await supabase.from('services').delete().eq('id', id)
            if (error) throw error
            toast.success('Service deleted')
            fetchServices()
        } catch (error: any) {
            toast.error('Failed to delete service')
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Services</h1>
                    <p className="text-muted-foreground mt-2">Manage your agency's service offerings.</p>
                </div>

                <Button className="gap-2" onClick={() => handleOpenDialog()}>
                    <Plus className="h-4 w-4" />
                    Add Service
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Services</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : services.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed bg-muted/20">
                            <h3 className="font-semibold text-lg">No services found</h3>
                            <p className="text-sm text-muted-foreground mt-1 mb-4">You haven't added any services yet.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-[80px]">Order</TableHead>
                                    <TableHead>Service</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {services.map((service) => (
                                    <TableRow key={service.id}>
                                        <TableCell className="font-medium text-muted-foreground">{service.order_index}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{service.title}</div>
                                            <div className="text-xs text-muted-foreground">/{service.slug}</div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={service.status === 'published' ? 'default' : 'secondary'}>
                                                {service.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(service)}>
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(service.id, service.title)}>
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
                <DialogContent className="max-w-3xl max-h-[90vh] flex flex-col p-0">
                    <DialogHeader className="p-6 pb-0">
                        <DialogTitle>{formData.id ? 'Edit Service' : 'Create Service'}</DialogTitle>
                        <DialogDescription>Define your service offering, deliverables, and process steps.</DialogDescription>
                    </DialogHeader>

                    <ScrollArea className="flex-1 p-6 pt-2">
                        <form id="service-form" onSubmit={handleSubmit} className="space-y-8">

                            {/* General */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">General Information</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <Label>Title</Label>
                                        <Input name="title" value={formData.title} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Slug</Label>
                                        <Input name="slug" value={formData.slug} onChange={handleChange} required />
                                    </div>
                                    <div className="space-y-2">
                                        <Label>Icon (lucide name or emoji)</Label>
                                        <Input name="icon" value={formData.icon} onChange={handleChange} placeholder="e.g. Layout" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Order Index</Label>
                                            <Input type="number" name="order_index" value={formData.order_index} onChange={handleChange} />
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
                                </div>

                                <div className="space-y-2">
                                    <Label>Short Description (Card format max 160 chars)</Label>
                                    <Textarea name="short_description" value={formData.short_description} onChange={handleChange} maxLength={160} rows={2} />
                                </div>
                                <div className="space-y-2">
                                    <Label>Full Overview</Label>
                                    <Textarea name="overview" value={formData.overview} onChange={handleChange} rows={5} />
                                </div>
                            </div>

                            {/* Deliverables */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Deliverables</h3>
                                <div className="flex gap-2">
                                    <Input
                                        value={newDeliverable}
                                        onChange={(e) => setNewDeliverable(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addDeliverable(); } }}
                                        placeholder="Add a deliverable (e.g. Responsive Design)"
                                    />
                                    <Button type="button" variant="secondary" onClick={addDeliverable}>Add</Button>
                                </div>
                                {deliverables.length > 0 && (
                                    <div className="flex flex-col gap-2 p-4 bg-muted/20 border rounded-md">
                                        {deliverables.map((item, idx) => (
                                            <div key={idx} className="flex items-center justify-between bg-background border px-3 py-2 rounded-md shadow-sm">
                                                <span className="text-sm">{item}</span>
                                                <Button type="button" variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeDeliverable(idx)}>
                                                    <X className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Process Steps */}
                            <div className="space-y-4">
                                <h3 className="font-semibold text-lg border-b pb-2">Process Steps</h3>
                                <div className="space-y-4">
                                    {processSteps.map((step, idx) => (
                                        <Card key={idx} className="relative group">
                                            <Button type="button" variant="destructive" size="icon" className="absolute -top-3 -right-3 h-6 w-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeProcessStep(idx)}>
                                                <X className="h-3 w-3" />
                                            </Button>
                                            <CardContent className="p-4 flex gap-4">
                                                <div className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center font-bold shrink-0">
                                                    {step.step}
                                                </div>
                                                <div className="flex-1 space-y-3">
                                                    <Input
                                                        placeholder="Step Title (e.g. Discovery Call)"
                                                        value={step.title}
                                                        onChange={(e) => updateProcessStep(idx, 'title', e.target.value)}
                                                    />
                                                    <Textarea
                                                        placeholder="Step Description..."
                                                        rows={2}
                                                        value={step.description}
                                                        onChange={(e) => updateProcessStep(idx, 'description', e.target.value)}
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    ))}
                                    <Button type="button" variant="outline" className="w-full border-dashed" onClick={addProcessStep}>
                                        <Plus className="h-4 w-4 mr-2" /> Add Process Step
                                    </Button>
                                </div>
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
                        <Button type="submit" form="service-form" disabled={submitting}>
                            {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {formData.id ? 'Save Changes' : 'Create Service'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    )
}
