import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { Plus, Pencil } from 'lucide-react'

// Hardcoded for MVP since we primarily only edit the homepage content natively via `page_content`.
const STATIC_PAGES = [
    {
        id: 'home',
        title: 'Homepage',
        slug: '/',
        status: 'published',
        description: 'Primary landing page.'
    },
    {
        id: 'about',
        title: 'About Us',
        slug: '/about',
        status: 'draft',
        description: 'Agency story and information.'
    },
    {
        id: 'contact',
        title: 'Contact',
        slug: '/contact',
        status: 'published',
        description: 'Submission form for prospects.'
    }
]

export default async function TopLevelPagesAdmin() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Pages</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage your website's static landing pages.
                    </p>
                </div>
                <Button asChild className="gap-2" variant="outline" disabled>
                    <Link href="#">
                        <Plus className="h-4 w-4" />
                        Create Page
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Pages</CardTitle>
                    <CardDescription>
                        A list of your published static pages and drafts.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Title</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {STATIC_PAGES.map((page) => (
                                <TableRow key={page.id}>
                                    <TableCell className="font-medium">
                                        <div className="flex flex-col">
                                            <span>{page.title}</span>
                                            <span className="text-xs text-muted-foreground font-normal">{page.slug}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-muted-foreground text-sm">
                                        {page.description}
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={page.status === 'published' ? 'default' : 'secondary'}
                                            className="capitalize"
                                        >
                                            {page.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        {page.id === 'home' ? (
                                            <Button asChild size="sm">
                                                <Link href={`/admin/pages/${page.id}`}>
                                                    <Pencil className="mr-2 h-3.5 w-3.5" />
                                                    Edit Page
                                                </Link>
                                            </Button>
                                        ) : (
                                            <Button size="sm" variant="outline" disabled>
                                                <Pencil className="mr-2 h-3.5 w-3.5" />
                                                Edit Page
                                            </Button>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
