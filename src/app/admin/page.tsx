import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FileText, Users, ShoppingBag, FolderOpen, ArrowUpRight, MessageSquare, Layers } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'

export default async function AdminPage() {
    const supabase = await createClient()

    // Aggregate queries in Supabase
    const [
        { count: statPosts },
        { count: statTemplates },
        { count: statServices },
        { count: statRequests },
        { data: recentContacts }
    ] = await Promise.all([
        supabase.from('blog_posts').select('*', { count: 'exact', head: true }),
        supabase.from('templates').select('*', { count: 'exact', head: true }),
        supabase.from('services').select('*', { count: 'exact', head: true }),
        supabase.from('contacts').select('*', { count: 'exact', head: true }),
        supabase.from('contacts').select('*').order('created_at', { ascending: false }).limit(5)
    ])

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Admin Overview</h1>
                <p className="text-muted-foreground mt-2">
                    Manage your agency's content, templates, and client inquiries.
                </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Inquiries</CardTitle>
                        <MessageSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{statRequests || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            New project contacts
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Blog Posts</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{statPosts || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            Published articles
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Free Templates</CardTitle>
                        <FolderOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{statTemplates || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            Live in library
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Services</CardTitle>
                        <Layers className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{statServices || 0}</div>
                        <p className="text-xs text-muted-foreground">
                            Displayed on frontend
                        </p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <Card className="col-span-4">
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <div className="space-y-1">
                                <CardTitle>Recent Project Requests</CardTitle>
                                <CardDescription>
                                    Recent client contacts requiring your response.
                                </CardDescription>
                            </div>
                            <Button asChild size="sm" variant="outline">
                                <Link href="/admin/contacts">
                                    View All <ArrowUpRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Client Name</TableHead>
                                    <TableHead>Service Interest</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {recentContacts && recentContacts.length > 0 ? recentContacts.map(contact => (
                                    <TableRow key={contact.id}>
                                        <TableCell className="font-medium">
                                            <div className="font-semibold">{contact.full_name}</div>
                                            <div className="text-sm text-muted-foreground">{contact.email}</div>
                                        </TableCell>
                                        <TableCell>{contact.service_interest}</TableCell>
                                        <TableCell>
                                            <Badge variant={contact.status === 'new' ? 'default' : contact.status === 'responded' ? 'outline' : 'secondary'}>
                                                {contact.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className="text-center text-muted-foreground py-4">No recent inquiries found.</TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Quick Actions</CardTitle>
                        <CardDescription>
                            Shortcuts for your most frequent tasks.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-2">
                        <Button asChild variant="outline" className="justify-start shadow-none">
                            <Link href="/admin/pages">
                                <FileText className="mr-2 h-4 w-4" />
                                Edit Homepage Shell
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="justify-start shadow-none">
                            <Link href="/admin/blog">
                                <FileText className="mr-2 h-4 w-4" />
                                Write a New Blog Post
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="justify-start shadow-none">
                            <Link href="/admin/templates">
                                <FolderOpen className="mr-2 h-4 w-4" />
                                Upload New Template
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="justify-start shadow-none">
                            <Link href="/admin/users">
                                <Users className="mr-2 h-4 w-4" />
                                Manage CMS Users
                            </Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
