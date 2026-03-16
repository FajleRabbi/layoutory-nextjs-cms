import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { format } from 'date-fns'
import Link from 'next/link'
import { Pencil } from 'lucide-react'

// Define the available sections for the homepage
const HOMEPAGE_SECTIONS = [
    { key: 'hero', title: 'Hero Section', description: 'Main headline, subheadline, and CTAs.' },
    { key: 'trust_bar', title: 'Trust Bar', description: 'Social proof logos and text.' },
    { key: 'features', title: 'Features Block', description: 'What sets us apart text and cards.' },
    { key: 'case_studies_heading', title: 'Case Studies Header', description: 'Heading and text for portfolio module.' },
    { key: 'templates_heading', title: 'Templates Header', description: 'Heading and text for templates module.' },
    { key: 'execution', title: 'Execution Model', description: 'Process steps and execution strategy.' },
    { key: 'testimonials', title: 'Testimonial Section', description: 'Client feedback and reviews.' },
    { key: 'blog_heading', title: 'Blog Header', description: 'Heading for recent blog articles.' },
    { key: 'cta_block', title: 'Final CTA Block', description: 'Bottom CTA section before footer.' }
]

export default async function PagesAdminPage() {
    const supabase = await createClient()

    // Fetch existing section content
    const { data: pageContent, error } = await supabase
        .from('page_content')
        .select('*')

    // Map section data to easily accessible dictionary
    const contentMap = new Map(pageContent?.map(item => [item.section_key, item]))

    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Homepage Editor</h1>
                    <p className="text-muted-foreground mt-2">
                        Manage your homepage layout content dynamically.
                    </p>
                </div>
                <Button asChild className="gap-2">
                    <Link href="/">
                        View Live Site
                    </Link>
                </Button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Homepage Sections</CardTitle>
                    <CardDescription>
                        Edit the content blocks mapping to your layoutory agency theme.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    {error ? (
                        <div className="p-4 text-sm text-destructive bg-destructive/10 rounded-lg">
                            Error loading content metrics: {error.message}
                        </div>
                    ) : (
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Section Title</TableHead>
                                    <TableHead>Description</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Last Updated</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {HOMEPAGE_SECTIONS.map((section) => {
                                    const hasData = contentMap.has(section.key)
                                    const itemData = contentMap.get(section.key)
                                    return (
                                        <TableRow key={section.key}>
                                            <TableCell className="font-medium">
                                                {section.title}
                                            </TableCell>
                                            <TableCell className="text-muted-foreground text-sm">
                                                {section.description}
                                            </TableCell>
                                            <TableCell>
                                                <Badge
                                                    variant={hasData ? 'default' : 'secondary'}
                                                    className="capitalize"
                                                >
                                                    {hasData ? 'Edited' : 'Default'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="text-muted-foreground text-sm">
                                                {hasData && itemData?.updated_at ? format(new Date(itemData.updated_at), 'MMM d, yyyy') : '—'}
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button asChild size="sm" variant="outline">
                                                    <Link href={`/admin/pages/home/${section.key}`}>
                                                        <Pencil className="mr-2 h-3.5 w-3.5" />
                                                        Edit Content
                                                    </Link>
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
