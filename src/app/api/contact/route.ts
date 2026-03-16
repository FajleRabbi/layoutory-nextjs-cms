import { NextResponse } from "next/server"
import * as z from "zod"
import { createClient } from "@/lib/supabase/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY || "dummy_key")

// Match the client-side validation schema
const contactSchema = z.object({
    full_name: z.string().min(2),
    email: z.string().email(),
    phone: z.string().optional(),
    service_interest: z.string(),
    budget_range: z.string().optional(),
    message: z.string().min(10),
})

export async function POST(req: Request) {
    try {
        const body = await req.json()

        // 1. Server-side validation
        const result = contactSchema.safeParse(body)
        if (!result.success) {
            return NextResponse.json(
                { error: "Invalid form data.", details: result.error.format() },
                { status: 400 }
            )
        }

        const { full_name, email, phone, service_interest, budget_range, message } = result.data

        // 2. Insert to Supabase `contacts` table
        const supabase = await createClient()

        // Assuming we capture user_id if they are logged in.
        const { data: { user } } = await supabase.auth.getUser()

        const { error: dbError } = await supabase
            .from("contacts")
            .insert({
                full_name,
                email,
                phone,
                service_interest,
                budget_range,
                message,
                user_id: user?.id || null, // null if guest
                status: 'new'
            })

        if (dbError) {
            console.error("Supabase insert error:", dbError)
            // We log but might not fail the request if we still want to try sending email
            // But usually, we'd throw
            throw new Error("Failed to save contact request to database.")
        }

        // 3. Send email to Admin using Resend
        if (process.env.RESEND_API_KEY && process.env.ADMIN_EMAIL) {
            const { error: resendError } = await resend.emails.send({
                from: 'Layoutory Contact Form <onboarding@resend.dev>', // Update this to verified domain when going to prod
                to: process.env.ADMIN_EMAIL,
                subject: `New Project Inquiry from ${full_name}`,
                html: `
          <h2>New Contact Request</h2>
          <p><strong>Name:</strong> ${full_name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
          <p><strong>Service Interest:</strong> ${service_interest}</p>
          <p><strong>Budget Range:</strong> ${budget_range || 'N/A'}</p>
          <p><strong>Message:</strong></p>
          <blockquote style="background: #f4f4f5; padding: 12px; border-left: 4px solid #4f46e5;">
            ${message}
          </blockquote>
          <hr />
          <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/admin/contacts">View in Admin Dashboard</a></p>
        `,
            })

            if (resendError) {
                console.error("Resend delivery failed:", resendError)
                // We do not throw to avoid failing the user UX if email fails but DB succeeded.
            }
        } else {
            console.warn("Skipped sending email. RESEND_API_KEY or ADMIN_EMAIL missing.")
        }

        // 4. Return success
        return NextResponse.json(
            { success: true, message: "Contact request submitted successfully." },
            { status: 200 }
        )

    } catch (error: any) {
        console.error("Contact API Error:", error.message)
        return NextResponse.json(
            { error: "Internal server error. Please try again later." },
            { status: 500 }
        )
    }
}
