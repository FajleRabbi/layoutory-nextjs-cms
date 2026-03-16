import type { Metadata } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'

const inter = Inter({
    variable: '--font-sans',
    subsets: ['latin'],
})

const plusJakartaSans = Plus_Jakarta_Sans({
    variable: '--font-heading',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'Layoutory — Web Agency & Template Platform',
    description: 'Convert visitors into agency client inquiries',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${inter.variable} ${plusJakartaSans.variable} font-sans antialiased text-foreground bg-background`}>
                <TooltipProvider>
                    {children}
                    <Toaster richColors position="top-right" />
                </TooltipProvider>
            </body>
        </html>
    )
}
