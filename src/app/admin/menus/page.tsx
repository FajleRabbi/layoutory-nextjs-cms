'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { Loader2, Plus, Trash, GripVertical, Settings, Edit2 } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

export default function MenusAdminPage() {
    const [menus, setMenus] = useState<any[]>([])
    const [activeMenuId, setActiveMenuId] = useState<string | null>(null)
    const [menuItems, setMenuItems] = useState<any[]>([])

    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [isMenuDialogOpen, setIsMenuDialogOpen] = useState(false)
    const [isItemDialogOpen, setIsItemDialogOpen] = useState(false)

    const supabase = createClient()

    // Form states
    const [menuForm, setMenuForm] = useState({ id: '', name: '', location: '' })
    const [itemForm, setItemForm] = useState({ id: '', title: '', url: '', target: '_self' })

    const fetchMenus = async () => {
        setLoading(true)
        const { data, error } = await supabase.from('menus').select('*').order('name')
        if (error) {
            toast.error('Failed to load menus')
            console.error(error)
        } else {
            setMenus(data || [])
            if (data && data.length > 0 && !activeMenuId) {
                setActiveMenuId(data[0].id)
                fetchMenuItems(data[0].id)
            } else if (activeMenuId) {
                fetchMenuItems(activeMenuId)
            }
        }
        setLoading(false)
    }

    const fetchMenuItems = async (menuId: string) => {
        const { data, error } = await supabase
            .from('menu_items')
            .select('*')
            .eq('menu_id', menuId)
            .order('sort_order')

        if (error) {
            toast.error('Failed to load menu items')
        } else {
            setMenuItems(data || [])
        }
    }

    useEffect(() => {
        fetchMenus()
    }, [])

    const handleMenuChange = (id: string) => {
        setActiveMenuId(id)
        fetchMenuItems(id)
    }

    // --- Menu Actions ---
    const handleMenuSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitting(true)

        const payload = { name: menuForm.name, location: menuForm.location }

        try {
            if (menuForm.id) {
                const { error } = await supabase.from('menus').update(payload).eq('id', menuForm.id)
                if (error) throw error
                toast.success('Menu updated successfully')
            } else {
                const { error } = await supabase.from('menus').insert([payload])
                if (error) throw error
                toast.success('Menu created successfully')
            }
            setIsMenuDialogOpen(false)
            fetchMenus()
        } catch (error: any) {
            toast.error(error.message || 'Error saving menu')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDeleteMenu = async (id: string) => {
        if (!confirm('Are you sure you want to delete this menu permanently?')) return
        try {
            const { error } = await supabase.from('menus').delete().eq('id', id)
            if (error) throw error
            toast.success('Menu deleted')
            setActiveMenuId(null)
            fetchMenus()
        } catch (error: any) {
            toast.error('Failed to delete menu')
        }
    }

    // --- Item Actions ---
    const handleOpenItemDialog = (item?: any) => {
        if (item) {
            setItemForm({ id: item.id, title: item.title, url: item.url, target: item.target })
        } else {
            setItemForm({ id: '', title: '', url: '', target: '_self' })
        }
        setIsItemDialogOpen(true)
    }

    const handleItemSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!activeMenuId) return toast.error('Please select a menu first')

        setSubmitting(true)
        const payload = {
            menu_id: activeMenuId,
            title: itemForm.title,
            url: itemForm.url,
            target: itemForm.target,
            sort_order: menuItems.length
        }

        try {
            if (itemForm.id) {
                const { error } = await supabase.from('menu_items').update(payload).eq('id', itemForm.id)
                if (error) throw error
                toast.success('Menu item updated')
            } else {
                const { error } = await supabase.from('menu_items').insert([payload])
                if (error) throw error
                toast.success('Menu item added')
            }
            setIsItemDialogOpen(false)
            fetchMenuItems(activeMenuId)
        } catch (error: any) {
            toast.error(error.message || 'Error saving menu item')
        } finally {
            setSubmitting(false)
        }
    }

    const handleDeleteItem = async (id: string) => {
        if (!confirm('Delete this menu item?')) return
        try {
            const { error } = await supabase.from('menu_items').delete().eq('id', id)
            if (error) throw error
            toast.success('Item deleted')
            if (activeMenuId) fetchMenuItems(activeMenuId)
        } catch (error: any) {
            toast.error('Failed to delete item')
        }
    }

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Navigation Menus</h1>
                    <p className="text-muted-foreground mt-2">
                        Build and arrange mega menus, headers, and footers.
                    </p>
                </div>

                <Dialog open={isMenuDialogOpen} onOpenChange={setIsMenuDialogOpen}>
                    <DialogTrigger asChild>
                        <Button className="gap-2" onClick={() => setMenuForm({ id: '', name: '', location: '' })}>
                            <Plus className="h-4 w-4" />
                            Create Menu
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>{menuForm.id ? 'Edit Menu' : 'New Menu Position'}</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleMenuSubmit} className="space-y-4 py-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Menu Name</Label>
                                <Input
                                    id="menu-name"
                                    value={menuForm.name}
                                    onChange={(e) => setMenuForm(prev => ({ ...prev, name: e.target.value }))}
                                    placeholder="e.g. Main Header Navigation"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="location">System Location Key</Label>
                                <Input
                                    id="location"
                                    value={menuForm.location}
                                    onChange={(e) => setMenuForm(prev => ({ ...prev, location: e.target.value }))}
                                    placeholder="e.g. primary-header, footer-cols-1"
                                    required
                                />
                            </div>
                            <DialogFooter>
                                <Button type="submit" disabled={submitting}>
                                    {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                    {menuForm.id ? 'Save Changes' : 'Create Menu Block'}
                                </Button>
                            </DialogFooter>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            {loading && !activeMenuId ? (
                <div className="flex justify-center p-12"><Loader2 className="h-8 w-8 animate-spin text-muted-foreground" /></div>
            ) : menus.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center p-12 text-center border-dashed">
                        <h3 className="font-semibold text-lg text-foreground/80">No menus created yet</h3>
                        <p className="text-sm text-muted-foreground mt-1 mb-4">Create your first spatial menu block to begin assembling navigation trees.</p>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                    {/* Menu Selector Sidebar */}
                    <div className="lg:col-span-1 space-y-4">
                        <Card>
                            <CardHeader className="pb-3 border-b border-border/40">
                                <CardTitle className="text-sm uppercase tracking-wider text-muted-foreground tracking-widest text-xs">Menu Blocks</CardTitle>
                            </CardHeader>
                            <CardContent className="p-0">
                                <ul className="flex flex-col w-full">
                                    {menus.map(menu => (
                                        <li
                                            key={menu.id}
                                            onClick={() => handleMenuChange(menu.id)}
                                            className={`p-3 px-4 border-b border-border/40 cursor-pointer transition-colors duration-200 flex justify-between items-center group
                                                ${activeMenuId === menu.id ? 'bg-primary/10 border-l-4 border-l-primary' : 'hover:bg-muted/40 border-l-4 border-l-transparent'}
                                            `}
                                        >
                                            <div>
                                                <p className={`font-medium text-sm ${activeMenuId === menu.id ? 'text-primary' : 'text-foreground'}`}>{menu.name}</p>
                                                <p className="text-xs text-muted-foreground font-mono mt-0.5">{menu.location}</p>
                                            </div>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                    setMenuForm(menu)
                                                    setIsMenuDialogOpen(true)
                                                }}
                                            >
                                                <Settings className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                                            </Button>
                                        </li>
                                    ))}
                                </ul>
                            </CardContent>
                        </Card>
                        {menus.length > 0 && activeMenuId && (
                            <Button
                                variant="outline"
                                className="w-full text-destructive hover:bg-destructive/10 border-destructive/20"
                                onClick={() => handleDeleteMenu(activeMenuId)}
                            >
                                <Trash className="h-4 w-4 mr-2" /> Delete Active Menu
                            </Button>
                        )}

                    </div>

                    {/* Menu Items Builder */}
                    <div className="lg:col-span-3">
                        <Card className="h-full border-border/50 bg-background/50 backdrop-blur-sm shadow-xl shadow-primary/5">
                            <CardHeader className="flex flex-row items-center justify-between py-4 bg-muted/20 border-b border-border/40">
                                <div>
                                    <CardTitle>Menu items structure</CardTitle>
                                    <CardDescription>Drag and drop items to organize your menu tree.</CardDescription>
                                </div>
                                <Button size="sm" onClick={() => handleOpenItemDialog()} disabled={!activeMenuId}>
                                    <Plus className="h-4 w-4 mr-2" /> Add Link
                                </Button>
                            </CardHeader>
                            <CardContent className="p-4 bg-muted/10 min-h-[400px]">
                                {menuItems.length === 0 ? (
                                    <div className="flex flex-col items-center justify-center h-full min-h-[300px] border-2 border-dashed border-border/60 rounded-xl bg-background/40">
                                        <p className="text-muted-foreground">This menu block is hollow.</p>
                                        <Button variant="link" onClick={() => handleOpenItemDialog()} className="mt-2 text-primary">
                                            Inject first hyperlink node
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        {menuItems.map((item) => (
                                            <div key={item.id} className="flex items-center gap-3 p-3 bg-background border border-border/60 rounded-lg shadow-sm transition-all hover:border-primary/40 group">
                                                <div className="cursor-grab hover:bg-muted p-1 rounded">
                                                    <GripVertical className="h-4 w-4 text-muted-foreground" />
                                                </div>
                                                <div className="flex-1 flex items-center justify-between">
                                                    <div>
                                                        <span className="font-medium text-sm block">{item.title}</span>
                                                        <span className="text-xs font-mono text-muted-foreground truncate max-w-[300px] block mt-0.5">{item.url}</span>
                                                    </div>
                                                    <div className="flex gap-2">
                                                        <span className="text-[10px] uppercase bg-secondary/50 text-secondary-foreground px-2 py-0.5 rounded-full inline-flex items-center">
                                                            {item.target === '_blank' ? 'New Tab' : 'Self'}
                                                        </span>
                                                        <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleOpenItemDialog(item)}>
                                                            <Edit2 className="h-3.5 w-3.5 text-muted-foreground" />
                                                        </Button>
                                                        <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => handleDeleteItem(item.id)}>
                                                            <Trash className="h-3.5 w-3.5" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            )}

            {/* Menu Item Dialog */}
            <Dialog open={isItemDialogOpen} onOpenChange={setIsItemDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>{itemForm.id ? 'Edit Link Node' : 'Add Hyperlink to Node'}</DialogTitle>
                    </DialogHeader>
                    <form onSubmit={handleItemSubmit} className="space-y-4 py-4">
                        <div className="space-y-2">
                            <Label htmlFor="item-title">Navigation Label</Label>
                            <Input
                                id="item-title"
                                value={itemForm.title}
                                onChange={(e) => setItemForm(prev => ({ ...prev, title: e.target.value }))}
                                placeholder="e.g. About Us"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="item-url">Destination URL</Label>
                            <Input
                                id="item-url"
                                value={itemForm.url}
                                onChange={(e) => setItemForm(prev => ({ ...prev, url: e.target.value }))}
                                placeholder="/about or https://..."
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Behavior</Label>
                            <Select
                                value={itemForm.target}
                                onValueChange={(val) => setItemForm(p => ({ ...p, target: val }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Select behavior" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="_self">Standard Load (_self)</SelectItem>
                                    <SelectItem value="_blank">New Tab / Window (_blank)</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <DialogFooter className="pt-4">
                            <Button type="button" variant="outline" onClick={() => setIsItemDialogOpen(false)}>Cancel</Button>
                            <Button type="submit" disabled={submitting}>
                                {submitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                {itemForm.id ? 'Save Node' : 'Mount Link'}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>
        </div>
    )
}
