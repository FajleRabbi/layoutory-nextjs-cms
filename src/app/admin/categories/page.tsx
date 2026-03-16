'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, Plus, Trash, Edit2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

export default function CategoriesAdminPage() {
    const [categories, setCategories] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [formData, setFormData] = useState({ id: '', name: '', slug: '', parent_id: 'none', is_video_mode: false })
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const supabase = createClient()

    const fetchCategories = async () => {
        setLoading(true)
        const { data, error } = await supabase.from('categories').select('*').order('name')
        if (error) {
            toast.error('Failed to load categories')
            console.error(error)
        } else {
            setCategories(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchCategories()
    }, [])

    const handleOpenDialog = (cat?: any) => {
        if (cat) {
            setFormData({ id: cat.id, name: cat.name, slug: cat.slug, parent_id: cat.parent_id || 'none', is_video_mode: cat.is_video_mode || false })
        } else {
            setFormData({ id: '', name: '', slug: '', parent_id: 'none', is_video_mode: false })
        }
        setIsDialogOpen(true)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))

        if (name === 'name' && !formData.id && !formData.slug) {
            setFormData(prev => ({
                ...prev,
                slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
            }))
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)

        const payload = {
            name: formData.name,
            slug: formData.slug,
            parent_id: formData.parent_id === 'none' ? null : formData.parent_id,
            is_video_mode: formData.is_video_mode
        }

        try {
            if (formData.id) {
                const { error } = await supabase
                    .from('categories')
                    .update(payload)
                    .eq('id', formData.id)
                if (error) throw error
                toast.success('Category updated successfully')
            } else {
                const { error } = await supabase
                    .from('categories')
                    .insert([payload])
                if (error) throw error
                toast.success('Category created successfully')
            }
            setIsDialogOpen(false)
            fetchCategories()
        } catch (error: any) {
            toast.error(error.message || 'Error saving category')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this category?')) return
        try {
            const { error } = await supabase.from('categories').delete().eq('id', id)
            if (error) throw error
            toast.success('Category deleted')
            fetchCategories()
        } catch (error: any) {
            toast.error('Failed to delete category')
        }
    }

    // Helper to format category hierarchy
    const getParentName = (parentId: string) => {
        const parent = categories.find(c => c.id === parentId)
        return parent ? parent.name : '-'
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Categories</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage hierarchical categories for posts.
                    </p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2" onClick={() => handleOpenDialog()}>
                            <Plus className="h-4 w-4" />
                            Add Category
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{formData.id ? 'Edit Category' : 'Create Category'}</DialogTitle>
                            <DialogDescription>
                                Categories can be nested to create a structured taxonomy.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Name</Label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug</Label>
                                <Input
                                    id="slug"
                                    name="slug"
                                    value={formData.slug}
                                    onChange={handleChange}
                                    required
                                />
                                <p className="text-xs text-muted-foreground">The URL-friendly version of the name.</p>
                            </div>
                            <div className="space-y-2">
                                <Label>Parent Category</Label>
                                <Select
                                    value={formData.parent_id}
                                    onValueChange={(val) => setFormData(p => ({ ...p, parent_id: val }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a parent category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="none">None (Top Level)</SelectItem>
                                        {categories.filter(c => c.id !== formData.id).map(c => (
                                            <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center space-x-2 pt-2 pb-2">
                                <Switch
                                    id="is_video_mode"
                                    checked={formData.is_video_mode}
                                    onCheckedChange={(checked) => setFormData(p => ({ ...p, is_video_mode: checked }))}
                                />
                                <div className="space-y-0.5">
                                    <Label htmlFor="is_video_mode">Enable Video Mode</Label>
                                    <p className="text-xs text-muted-foreground mr-2">Use a video gallery layout for this category.</p>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button type="submit" disabled={submitting}>
                                    {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {formData.id ? 'Save Changes' : 'Create Category'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Categories</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : categories.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed bg-muted/20">
                            <h3 className="font-semibold text-lg">No categories found</h3>
                            <p className="text-sm text-muted-foreground mt-1 mb-4">You haven't added any categories yet.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Slug</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Parent</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {categories.map((cat) => (
                                    <TableRow key={cat.id}>
                                        <TableCell className="font-medium">{cat.name}</TableCell>
                                        <TableCell className="text-muted-foreground">{cat.slug}</TableCell>
                                        <TableCell>
                                            {cat.is_video_mode ? (
                                                <Badge variant="outline" className="border-primary/50 text-primary">Video</Badge>
                                            ) : (
                                                <Badge variant="secondary" className="font-normal text-muted-foreground">Standard</Badge>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {cat.parent_id ? (
                                                <span className="inline-flex items-center rounded-md bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                                                    {getParentName(cat.parent_id)}
                                                </span>
                                            ) : '-'}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(cat)}>
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(cat.id)}>
                                                    <Trash className="h-4 w-4" />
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
        </div>
    )
}
