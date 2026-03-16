import { NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: Request, context: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await context.params
        const supabase = await createClient()

        // 1. Verify session
        const { data: { user }, error: authError } = await supabase.auth.getUser()
        if (authError || !user) {
            // Redirect to login if unauthorized (since this is called from a form POST, we can redirect)
            const referer = req.headers.get('referer') || '/'
            const loginUrl = new URL('/login', req.url)
            loginUrl.searchParams.set('redirect_back', new URL(referer).pathname)
            return NextResponse.redirect(loginUrl.toString(), 303)
        }

        // 2. Fetch template
        const { data: template, error: templateError } = await supabase
            .from('templates')
            .select('id, download_url')
            .eq('id', id)
            .single()

        if (templateError || !template || !template.download_url) {
            return new Response('Template or download URL not found', { status: 404 })
        }

        // 3. Log the download
        const { error: insertError } = await supabase
            .from('downloads')
            .insert({
                user_id: user.id,
                template_id: template.id
            })

        if (insertError) {
            console.error('Failed to log download:', insertError.message)
            // Error logging doesn't block the download
        }

        // 4. Transform to Signed URL if applicable (as per PRD)
        let redirectUrl = template.download_url;
        
        try {
            // Look for Supabase storage public URL pattern to convert to signed download URL
            if (redirectUrl.includes('/storage/v1/object/public/')) {
                const parts = redirectUrl.split('/storage/v1/object/public/');
                if (parts.length === 2) {
                    // Extract bucket and path e.g. "media/templates/file.zip" -> bucket="media", path="templates/file.zip"
                    const pathSegments = parts[1].split('/');
                    const bucket = pathSegments[0];
                    const filePath = pathSegments.slice(1).join('/');
                    
                    const { data: signedData, error: signError } = await supabase
                        .storage
                        .from(bucket)
                        .createSignedUrl(filePath, 60, { download: true }) // Expires in 60s
                        
                    if (!signError && signedData?.signedUrl) {
                        redirectUrl = signedData.signedUrl;
                    } else if (signError) {
                        console.error('Failed to generate signed URL:', signError.message)
                    }
                }
            }
        } catch (e) {
            console.error('Error generating signed URL, falling back to original:', e)
        }

        // 5. Redirect the user to trigger the download
        return NextResponse.redirect(redirectUrl, 303)
        
    } catch (error: any) {
        console.error('Download API error:', error.message)
        return new Response('Internal Server Error', { status: 500 })
    }
}
