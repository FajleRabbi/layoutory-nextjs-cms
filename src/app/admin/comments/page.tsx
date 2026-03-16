'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Loader2, CheckCircle, XCircle, ShieldAlert, Trash2 } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

export default function CommentsAdminPage() {
    const [comments, setComments] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('pending')

    const supabase = createClient()

    const fetchComments = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('comments')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            toast.error('Failed to load comments')
            console.error(error)
        } else {
            setComments(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchComments()
    }, [])

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const { error } = await supabase
                .from('comments')
                .update({ status: newStatus })
                .eq('id', id)
            if (error) throw error
            toast.success(`Comment marked as ${newStatus}`)
            fetchComments()
        } catch (error: any) {
            toast.error(error.message || 'Error updating status')
        }
    }

    const deleteComment = async (id: string) => {
        if (!confirm('Are you sure you want to delete this comment permanently?')) return
        try {
            const { error } = await supabase.from('comments').delete().eq('id', id)
            if (error) throw error
            toast.success('Comment deleted completely')
            fetchComments()
        } catch (error: any) {
            toast.error('Failed to delete comment')
        }
    }

    const filteredComments = activeTab === 'all'
        ? comments
        : comments.filter(c => c.status === activeTab)

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Comment Moderation</h1>
                    <p className="text-muted-foreground mt-2">
                        Review, approve, or mark spam on user comments.
                    </p>
                </div>
            </div>

            <Card>
                <CardHeader>
                    <Tabs defaultValue="pending" className="w-full" onValueChange={setActiveTab}>
                        <div className="flex justify-between items-center mb-4">
                            <TabsList>
                                <TabsTrigger value="pending">
                                    Pending ({comments.filter(c => c.status === 'pending').length})
                                </TabsTrigger>
                                <TabsTrigger value="approved">Approved</TabsTrigger>
                                <TabsTrigger value="spam">Spam</TabsTrigger>
                                <TabsTrigger value="rejected">Rejected</TabsTrigger>
                                <TabsTrigger value="all">All</TabsTrigger>
                            </TabsList>
                        </div>
                    </Tabs>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : filteredComments.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 text-center border-dashed border-2 border-border/60 rounded-xl bg-muted/10">
                            <h3 className="font-semibold text-lg text-foreground/80">No comments found</h3>
                            <p className="text-sm text-muted-foreground mt-1 mb-4">You're all caught up on moderation queue.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Author</TableHead>
                                    <TableHead>Comment</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Date</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {filteredComments.map((comment) => (
                                    <TableRow key={comment.id}>
                                        <TableCell className="font-medium align-top max-w-[150px]">
                                            <div className="flex flex-col">
                                                <span>{comment.author_name}</span>
                                                <span className="text-xs text-muted-foreground font-mono truncate">{comment.author_email}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell className="align-top py-4">
                                            <div className="line-clamp-3 text-sm">{comment.content}</div>
                                        </TableCell>
                                        <TableCell className="align-top py-4">
                                            <Badge variant={
                                                comment.status === 'approved' ? 'default' :
                                                    comment.status === 'spam' ? 'destructive' :
                                                        comment.status === 'rejected' ? 'outline' : 'secondary'
                                            } className="capitalize">{comment.status}</Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground align-top py-4 text-xs whitespace-nowrap">
                                            {new Date(comment.created_at).toLocaleDateString()}
                                        </TableCell>
                                        <TableCell className="text-right align-top py-4">
                                            <div className="flex justify-end gap-1">
                                                {comment.status !== 'approved' && (
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 focus:text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30" onClick={() => updateStatus(comment.id, 'approved')} title="Approve">
                                                        <CheckCircle className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                {comment.status !== 'rejected' && (
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-orange-500 hover:bg-orange-100 dark:hover:bg-orange-900/30" onClick={() => updateStatus(comment.id, 'rejected')} title="Reject">
                                                        <XCircle className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                {comment.status !== 'spam' && (
                                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10" onClick={() => updateStatus(comment.id, 'spam')} title="Mark as Spam">
                                                        <ShieldAlert className="h-4 w-4" />
                                                    </Button>
                                                )}
                                                <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:bg-muted" onClick={() => deleteComment(comment.id)} title="Delete completely">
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
        </div>
    )
}
