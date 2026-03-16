export default function AuthLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Decorative liquid background blob */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 blur-[120px] rounded-full pointer-events-none -z-10" />
            <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[60%] bg-secondary/30 blur-[120px] rounded-full pointer-events-none -z-10" />

            <div className="w-full max-w-md relative z-10">
                {children}
            </div>
        </div>
    )
}
