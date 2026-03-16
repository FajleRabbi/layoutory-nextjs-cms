'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Loader2, Users } from 'lucide-react'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { format } from 'date-fns'

export default function UsersAdminPage() {
    const supabase = createClient()
    const [profiles, setProfiles] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    const fetchProfiles = async () => {
        setLoading(true)
        // Note: the profiles table is what we use for managing role since managing auth.users is restricted.
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            toast.error('Failed to load users')
            console.error(error)
        } else {
            setProfiles(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchProfiles()
    }, [])

    const updateRole = async (id: string, newRole: string) => {
        try {
            const { error } = await supabase
                .from('profiles')
                .update({ role: newRole })
                .eq('id', id)
            if (error) throw error
            toast.success(`Role updated successfully to ${newRole}`)
            fetchProfiles()
        } catch (error: any) {
            toast.error(error.message || 'Error updating role (must be admin)')
        }
    }

    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Users & Roles</h1>
                    <p className="text-muted-foreground mt-2">Manage platform users and access permissions.</p>
                </div>
            </div>

            <Card className="flex-1">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Registered Users</CardTitle>
                        <Badge variant="secondary" className="font-mono">{profiles.length} total</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : profiles.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 text-center border rounded-lg border-dashed bg-muted/20">
                            <Users className="h-10 w-10 text-muted-foreground mb-4 opacity-50" />
                            <h3 className="font-semibold text-lg">No Users Found</h3>
                            <p className="text-sm text-muted-foreground mt-1">Setup profiles in Supabase.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>User ID</TableHead>
                                    <TableHead>Display Name</TableHead>
                                    <TableHead>Role</TableHead>
                                    <TableHead>Joined</TableHead>
                                    <TableHead className="text-right">Manage Role</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {profiles.map((profile) => (
                                    <TableRow key={profile.id}>
                                        <TableCell>
                                            <div className="text-xs text-muted-foreground font-mono truncate max-w-[150px]">{profile.id}</div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="font-medium">{profile.display_name || 'Anonymous User'}</div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={
                                                profile.role === 'admin' ? 'destructive' :
                                                    profile.role === 'editor' ? 'default' :
                                                        profile.role === 'author' ? 'secondary' : 'outline'
                                            }>
                                                {profile.role || 'customer'}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground text-sm">
                                            {format(new Date(profile.created_at || new Date()), 'MMM d, yyyy')}
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Select
                                                value={profile.role || 'customer'}
                                                onValueChange={(val) => updateRole(profile.id, val)}
                                            >
                                                <SelectTrigger className="w-[120px] ml-auto">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="customer">Customer</SelectItem>
                                                    <SelectItem value="author">Author</SelectItem>
                                                    <SelectItem value="editor">Editor</SelectItem>
                                                    <SelectItem value="admin">Admin</SelectItem>
                                                </SelectContent>
                                            </Select>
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
