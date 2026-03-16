'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, Plus, Trash, Edit2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import { Badge } from '@/components/ui/badge'

export default function RedirectsAdminPage() {
    const [redirects, setRedirects] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [isDialogOpen, setIsDialogOpen] = useState(false)
    const supabase = createClient()

    const [formData, setFormData] = useState({
        id: '',
        source: '',
        destination: '',
        type: '301',
        is_active: true
    })

    const fetchRedirects = async () => {
        setLoading(true)
        const { data, error } = await supabase.from('redirects').select('*').order('created_at', { ascending: false })
        if (error) {
            toast.error('Failed to load redirects')
            console.error(error)
        } else {
            setRedirects(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchRedirects()
    }, [])

    const handleOpenDialog = (red?: any) => {
        if (red) {
            setFormData({
                id: red.id,
                source: red.source,
                destination: red.destination,
                type: red.type.toString(),
                is_active: red.is_active
            })
        } else {
            setFormData({ id: '', source: '', destination: '', type: '301', is_active: true })
        }
        setIsDialogOpen(true)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target
        setFormData(prev => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)

        let formattedSource = formData.source.trim()
        if (!formattedSource.startsWith('/')) {
            formattedSource = '/' + formattedSource
        }

        let formattedDestination = formData.destination.trim()
        if (!formattedDestination.startsWith('/') && !formattedDestination.startsWith('http')) {
            formattedDestination = '/' + formattedDestination
        }

        const payload = {
            source: formattedSource,
            destination: formattedDestination,
            type: parseInt(formData.type, 10),
            is_active: formData.is_active
        }

        try {
            if (formData.id) {
                const { error } = await supabase.from('redirects').update(payload).eq('id', formData.id)
                if (error) throw error
                toast.success('Redirect updated successfully')
            } else {
                const { error } = await supabase.from('redirects').insert([payload])
                if (error) throw error
                toast.success('Redirect created successfully')
            }
            setIsDialogOpen(false)
            fetchRedirects()
        } catch (error: any) {
            if (error.code === '23505') {
                toast.error('A redirect from this source already exists')
            } else {
                toast.error(error.message || 'Error saving redirect')
            }
        } finally {
            setSubmitting(false)
        }
    }

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this redirect?')) return
        try {
            const { error } = await supabase.from('redirects').delete().eq('id', id)
            if (error) throw error
            toast.success('Redirect deleted')
            fetchRedirects()
        } catch (error: any) {
            toast.error('Failed to delete redirect')
        }
    }

    const toggleStatus = async (id: string, currentStatus: boolean) => {
        try {
            const { error } = await supabase.from('redirects').update({ is_active: !currentStatus }).eq('id', id)
            if (error) throw error
            toast.success(currentStatus ? 'Redirect disabled' : 'Redirect enabled')
            fetchRedirects()
        } catch (error: any) {
            toast.error('Failed to update status')
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Redirects Manager</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage SEO 301 and 302 redirects for your website.
                    </p>
                </div>

                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2" onClick={() => handleOpenDialog()}>
                            <Plus className="h-4 w-4" />
                            Add Redirect
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{formData.id ? 'Edit Redirect' : 'Create Redirect'}</DialogTitle>
                            <DialogDescription>
                                Set up URL forwarding to preserve SEO and prevent 404 errors.
                            </DialogDescription>
                        </DialogHeader>
                        <form onSubmit={handleSubmit} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="source">Source Path (Old URL)</Label>
                                <Input
                                    id="source"
                                    name="source"
                                    placeholder="/old-page"
                                    value={formData.source}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="destination">Destination (New URL)</Label>
                                <Input
                                    id="destination"
                                    name="destination"
                                    placeholder="/new-page or https://external.com"
                                    value={formData.destination}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label>Redirect Type</Label>
                                <Select
                                    value={formData.type}
                                    onValueChange={(val) => setFormData(p => ({ ...p, type: val }))}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="301">301 (Permanent - Best for SEO)</SelectItem>
                                        <SelectItem value="302">302 (Temporary)</SelectItem>
                                        <SelectItem value="307">307 (Temporary Redirect)</SelectItem>
                                        <SelectItem value="308">308 (Permanent Redirect)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center space-x-2 pt-2">
                                <Switch
                                    id="is_active"
                                    checked={formData.is_active}
                                    onCheckedChange={(checked) => setFormData(p => ({ ...p, is_active: checked }))}
                                />
                                <Label htmlFor="is_active">Enable Redirect</Label>
                            </div>
                            <DialogFooter className="pt-4">
                                <Button type="submit" disabled={submitting}>
                                    {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {formData.id ? 'Save Changes' : 'Create Redirect'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Redirect Rules</CardTitle>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : redirects.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-8 text-center border rounded-lg border-dashed bg-muted/20">
                            <h3 className="font-semibold text-lg">No redirects configured</h3>
                            <p className="text-sm text-muted-foreground mt-1 mb-4">You have not created any URL forwarding rules yet.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Source</TableHead>
                                    <TableHead>Destination</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {redirects.map((red) => (
                                    <TableRow key={red.id} className={!red.is_active ? 'opacity-50' : ''}>
                                        <TableCell>
                                            <Switch
                                                checked={red.is_active}
                                                onCheckedChange={() => toggleStatus(red.id, red.is_active)}
                                            />
                                        </TableCell>
                                        <TableCell className="font-medium font-mono text-sm">{red.source}</TableCell>
                                        <TableCell className="text-muted-foreground font-mono text-sm">{red.destination}</TableCell>
                                        <TableCell>
                                            <Badge variant={red.type === 301 || red.type === 308 ? "default" : "secondary"}>
                                                HTTP {red.type}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(red)}>
                                                    <Edit2 className="h-4 w-4" />
                                                </Button>
                                                <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(red.id)}>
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
