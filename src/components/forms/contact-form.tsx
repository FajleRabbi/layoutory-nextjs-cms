"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Loader2, Send } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"

const formSchema = z.object({
    full_name: z.string().min(2, "Name must be at least 2 characters."),
    email: z.string().email("Please enter a valid email address."),
    phone: z.string().optional(),
    service_interest: z.string().min(1, "Please select a service of interest."),
    budget_range: z.string().optional(),
    message: z.string().min(10, "Message must be at least 10 characters long."),
})

export type ContactFormValues = z.infer<typeof formSchema>

export function ContactForm() {
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [isSuccess, setIsSuccess] = useState(false)

    const form = useForm<ContactFormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            full_name: "",
            email: "",
            phone: "",
            service_interest: "",
            budget_range: "",
            message: "",
        },
    })

    async function onSubmit(data: ContactFormValues) {
        setIsSubmitting(true)

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                throw new Error("Failed to submit form")
            }

            setIsSuccess(true)
            toast.success("Message sent successfully!", {
                description: "We'll get back to you within 24 hours.",
            })
            form.reset()
        } catch (error) {
            toast.error("Something went wrong.", {
                description: "Please try again or email us directly.",
            })
        } finally {
            setIsSubmitting(false)
        }
    }

    if (isSuccess) {
        return (
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800/50 rounded-2xl p-8 text-center flex flex-col items-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-800/40 rounded-full flex items-center justify-center mb-6">
                    <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h3 className="text-2xl font-bold font-heading text-slate-900 dark:text-white mb-2">Message Sent Successfully!</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-sm">
                    Thank you for reaching out. Our team will review your project requirements and get back to you within 24 hours.
                </p>
                <Button
                    onClick={() => setIsSuccess(false)}
                    variant="outline"
                    className="border-slate-200 dark:border-slate-700"
                >
                    Send Another Message
                </Button>
            </div>
        )
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="full_name"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-slate-700 dark:text-slate-300">Full Name *</FormLabel>
                                <FormControl>
                                    <Input placeholder="John Doe" className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-500" />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-slate-700 dark:text-slate-300">Email Address *</FormLabel>
                                <FormControl>
                                    <Input type="email" placeholder="john@company.com" className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-500" />
                            </FormItem>
                        )}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-slate-700 dark:text-slate-300">Phone (Optional)</FormLabel>
                                <FormControl>
                                    <Input type="tel" placeholder="+1 (555) 000-0000" className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12" {...field} />
                                </FormControl>
                                <FormMessage className="text-red-500" />
                            </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="service_interest"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel className="text-slate-700 dark:text-slate-300">Service Interest *</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12">
                                            <SelectValue placeholder="Select a service" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Web Design & Development">Web Design & Development</SelectItem>
                                        <SelectItem value="Elementor Template Design">Elementor Template Design</SelectItem>
                                        <SelectItem value="Performance Optimization">Performance Optimization</SelectItem>
                                        <SelectItem value="Other">Other</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage className="text-red-500" />
                            </FormItem>
                        )}
                    />
                </div>

                <FormField
                    control={form.control}
                    name="budget_range"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-slate-700 dark:text-slate-300">Project Budget (Optional)</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 h-12">
                                        <SelectValue placeholder="Select budget range" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    <SelectItem value="Under $1k">Under $1k</SelectItem>
                                    <SelectItem value="$1k–$5k">$1k–$5k</SelectItem>
                                    <SelectItem value="$5k–$10k">$5k–$10k</SelectItem>
                                    <SelectItem value="$10k+">$10k+</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage className="text-red-500" />
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel className="text-slate-700 dark:text-slate-300">Project Details *</FormLabel>
                            <FormControl>
                                <Textarea
                                    placeholder="Tell us about your goals, timeline, and any specific requirements..."
                                    className="bg-slate-50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 min-h-[150px] resize-y"
                                    {...field}
                                />
                            </FormControl>
                            <FormMessage className="text-red-500" />
                        </FormItem>
                    )}
                />

                <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-14 text-lg font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg shadow-indigo-500/25 transition-all"
                >
                    {isSubmitting ? (
                        <>
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                            Sending Message...
                        </>
                    ) : (
                        <>
                            Send Message
                            <Send className="ml-2 h-5 w-5" />
                        </>
                    )}
                </Button>
            </form>
        </Form>
    )
}
