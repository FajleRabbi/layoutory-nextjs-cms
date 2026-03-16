import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

// Simple rate limit tracking in memory (Reset every server restart, but good enough for basic demo without Redis)
const rateLimitMap = new Map<string, { count: number, resetTime: number }>()
const RATE_LIMIT_COUNT = 5 // max 5 comments per hour per IP
const RATE_LIMIT_WINDOW = 60 * 60 * 1000 // 1 hour

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { post_id, author_name, author_email, content, honeypot } = body

        // 1. Honeypot check (Spam bots usually fill hidden fields)
        if (honeypot) {
            console.warn('Spam bot detected via honeypot')
            // Pretend it was successful to trick the bot
            return NextResponse.json({ success: true, message: 'Comment submitted successfully' })
        }

        // 2. Validate required fields
        if (!post_id || !author_name || !author_email || !content) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        // 3. Rate Limiting Check
        const ip = req.headers.get('x-forwarded-for') || 'unknown'
        if (ip !== 'unknown') {
            const now = Date.now()
            const record = rateLimitMap.get(ip)

            if (record && record.resetTime > now) {
                if (record.count >= RATE_LIMIT_COUNT) {
                    return NextResponse.json({ error: 'Too many comments submitted. Try again later.' }, { status: 429 })
                }
                record.count++
            } else {
                rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW })
            }
        }

        const supabase = await createClient()

        // 4. Save Comment (Defaults to 'pending' in DB)
        const { data, error } = await supabase
            .from('comments')
            .insert([{
                post_id,
                author_name,
                author_email,
                content,
                ip_address: ip
            }])
            .select()
            .single()

        if (error) {
            throw error
        }

        return NextResponse.json({
            success: true,
            message: 'Comment submitted successfully and is awaiting moderation',
            data
        })

    } catch (error: any) {
        console.error('Comment submission error:', error)
        return NextResponse.json({ error: 'Failed to submit comment' }, { status: 500 })
    }
}
