'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { toast } from 'sonner'
import { Loader2, Mail, Phone, Calendar, Flag, Check, Inbox } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { format } from 'date-fns'

export default function ContactsAdminPage() {
    const supabase = createClient()
    const [contacts, setContacts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [selectedContact, setSelectedContact] = useState<any>(null)

    const fetchContacts = async () => {
        setLoading(true)
        const { data, error } = await supabase
            .from('contacts')
            .select('*')
            .order('created_at', { ascending: false })

        if (error) {
            toast.error('Failed to load inquiries')
            console.error(error)
        } else {
            setContacts(data || [])
        }
        setLoading(false)
    }

    useEffect(() => {
        fetchContacts()
    }, [])

    const updateStatus = async (id: string, newStatus: string) => {
        try {
            const { error } = await supabase
                .from('contacts')
                .update({ status: newStatus })
                .eq('id', id)
            if (error) throw error
            toast.success(`Marked as ${newStatus.replace('_', ' ')}`)
            if (selectedContact && selectedContact.id === id) {
                setSelectedContact({ ...selectedContact, status: newStatus })
            }
            fetchContacts()
        } catch (error: any) {
            toast.error(error.message || 'Error updating status')
        }
    }

    return (
        <div className="flex flex-col gap-6 h-full">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Contact Inbox</h1>
                    <p className="text-muted-foreground mt-2">Manage incoming client project requests.</p>
                </div>
            </div>

            <Card className="flex-1">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle>Project Inquiries</CardTitle>
                        <Badge variant="secondary" className="font-mono">{contacts.filter(c => c.status === 'new').length} New</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="flex justify-center p-8"><Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /></div>
                    ) : contacts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center p-12 text-center border rounded-lg border-dashed bg-muted/20">
                            <Inbox className="h-10 w-10 text-muted-foreground mb-4 opacity-50" />
                            <h3 className="font-semibold text-lg">Inbox Zero</h3>
                            <p className="text-sm text-muted-foreground mt-1">No project requests have been submitted yet.</p>
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Client Name</TableHead>
                                    <TableHead>Service Interest</TableHead>
                                    <TableHead>Date received</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {contacts.map((contact) => (
                                    <TableRow key={contact.id} className="cursor-pointer hover:bg-muted/50 transition-colors" onClick={() => setSelectedContact(contact)}>
                                        <TableCell>
                                            <div className="font-medium">{contact.full_name}</div>
                                            <div className="text-xs text-muted-foreground font-mono">{contact.email}</div>
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant="outline" className="font-normal">{contact.service_interest}</Badge>
                                        </TableCell>
                                        <TableCell className="text-muted-foreground text-sm">
                                            {format(new Date(contact.created_at), 'MMM d, yyyy')}
                                        </TableCell>
                                        <TableCell>
                                            <Badge variant={
                                                contact.status === 'new' ? 'destructive' :
                                                    contact.status === 'in_review' ? 'secondary' : 'default'
                                            }>
                                                {contact.status.replace('_', ' ')}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="text-right">
                                            <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); setSelectedContact(contact); }}>
                                                View Details
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>

            <Dialog open={!!selectedContact} onOpenChange={(open) => !open && setSelectedContact(null)}>
                {selectedContact && (
                    <DialogContent className="sm:max-w-2xl">
                        <DialogHeader>
                            <div className="flex items-center justify-between w-full pr-6">
                                <div>
                                    <DialogTitle className="text-2xl">{selectedContact.full_name}</DialogTitle>
                                    <DialogDescription className="mt-1 flex items-center gap-2">
                                        <Mail className="h-3 w-3" /> {selectedContact.email}
                                        {selectedContact.phone && (
                                            <>
                                                <span className="text-border mx-1">•</span>
                                                <Phone className="h-3 w-3" /> {selectedContact.phone}
                                            </>
                                        )}
                                    </DialogDescription>
                                </div>
                                <Badge variant={
                                    selectedContact.status === 'new' ? 'destructive' :
                                        selectedContact.status === 'in_review' ? 'secondary' : 'default'
                                } className="uppercase tracking-wider">
                                    {selectedContact.status.replace('_', ' ')}
                                </Badge>
                            </div>
                        </DialogHeader>

                        <div className="grid gap-6 py-6 border-y border-border/50 my-2">
                            <div className="grid grid-cols-2 gap-4 bg-muted/30 p-4 rounded-lg">
                                <div>
                                    <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Interested In</p>
                                    <p className="font-medium flex items-center gap-2"><Flag className="h-4 w-4 text-primary" />{selectedContact.service_interest}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Budget Range</p>
                                    <p className="font-medium">{selectedContact.budget_range || 'Not specified'}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Received On</p>
                                    <p className="font-medium flex items-center gap-2"><Calendar className="h-4 w-4" />{format(new Date(selectedContact.created_at), 'PPP at p')}</p>
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase text-muted-foreground mb-1">Account Connected</p>
                                    <p className="font-medium">
                                        {selectedContact.user_id ? <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">Registered User</Badge> : <Badge variant="outline">Guest Visitor</Badge>}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <p className="text-sm font-semibold mb-2">Message</p>
                                <div className="bg-muted/10 border p-4 rounded-lg whitespace-pre-wrap text-sm leading-relaxed">
                                    {selectedContact.message}
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                            <div className="flex items-center gap-2">
                                <span className="text-sm font-medium text-muted-foreground">Update Status:</span>
                                <Select
                                    value={selectedContact.status}
                                    onValueChange={(val) => updateStatus(selectedContact.id, val)}
                                >
                                    <SelectTrigger className="w-[140px]">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="new">New</SelectItem>
                                        <SelectItem value="in_review">In Review</SelectItem>
                                        <SelectItem value="responded">Responded</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <Button asChild className="gap-2">
                                <a href={`mailto:${selectedContact.email}?subject=Re: Your inquiry for ${selectedContact.service_interest}`}>
                                    <Mail className="h-4 w-4" />
                                    Reply via Email
                                </a>
                            </Button>
                        </div>
                    </DialogContent>
                )}
            </Dialog>
        </div>
    )
}
