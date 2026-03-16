"use client"

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'
import { Switch } from '@/components/ui/switch'
import { ChevronLeft, Save, Eye, EyeOff } from 'lucide-react'
import { ImagePicker } from '@/components/admin/image-picker'

// Helper to check if string is probably a multi-line text (needs textarea)
const isLongText = (key: string, val: string) => String(val).length > 60 || key.includes('desc') || key.includes('text') || key.includes('content')
const isImageField = (key: string) => key.includes('image') || key.includes('icon_url') || key.includes('photo') || key.includes('thumbnail') || key.includes('avatar') || key.includes('bg_image')

export function EditorClient({ sectionKey, initialData, defaultStructure }: { sectionKey: string, initialData: any, defaultStructure: any }) {
    // Merge initial data with default to ensure all keys exist
    // Also ensure is_section_visible exists
    const startingData = { 
        is_section_visible: true,
        ...defaultStructure, 
        ...(initialData || {}) 
    }
    const [formData, setFormData] = useState<Record<string, any>>(startingData)
    
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)
    
    const router = useRouter()
    const supabase = createClient()

    const handleFieldChange = (key: string, value: any) => {
        setFormData(prev => ({ ...prev, [key]: value }))
    }

    const handleSave = async () => {
        setSaving(true)
        setError(null)
        setSuccess(false)
        
        try {
            // Check if exists
            const { data: existing } = await supabase.from('page_content').select('id').eq('section_key', sectionKey).single()
            
            if (existing) {
                const { error: updateErr } = await supabase.from('page_content').update({ content: formData, updated_at: new Date().toISOString() }).eq('section_key', sectionKey)
                if (updateErr) throw updateErr
            } else {
                const { error: insertErr } = await supabase.from('page_content').insert({ section_key: sectionKey, content: formData })
                if (insertErr) throw insertErr
            }
            
            setSuccess(true)
            router.refresh()
            
            setTimeout(() => setSuccess(false), 3000)
        } catch (err: any) {
            setError(err.message || 'Error saving content.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <div className="flex flex-col gap-6 max-w-4xl">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Button asChild variant="ghost" size="icon">
                        <Link href="/admin/pages/home">
                            <ChevronLeft className="h-5 w-5" />
                        </Link>
                    </Button>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight capitalize">{sectionKey.replace(/_/g, ' ')} Editor</h1>
                        <p className="text-muted-foreground mt-1">
                            Modify the core text and settings for this layout block.
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-800">
                    <div className="flex flex-col items-end">
                        <Label htmlFor="section-visibility" className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-0.5">Section Visibility</Label>
                        <span className="text-[10px] text-muted-foreground">{formData.is_section_visible ? 'Visible on Site' : 'Hidden from Site'}</span>
                    </div>
                    <Switch 
                        id="section-visibility"
                        checked={formData.is_section_visible}
                        onCheckedChange={(checked) => handleFieldChange('is_section_visible', checked)}
                    />
                </div>
            </div>

            <Card className="shadow-sm border-slate-200 dark:border-slate-800">
                <CardHeader className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-800 pb-4">
                    <div className="flex items-center justify-between w-full">
                        <div>
                            <CardTitle>Content Fields</CardTitle>
                            <CardDescription>
                                Update the fields below to immediately reflect changes on your website.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="flex flex-col gap-6 pt-6">
                    {error && <div className="p-4 text-sm text-destructive bg-destructive/10 rounded-lg border border-destructive/20 font-medium">{error}</div>}
                    {success && <div className="p-4 text-sm text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-500/20 font-medium flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Changes applied successfully to the live site.</div>}
                    
                    {!formData.is_section_visible && (
                        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/50 rounded-xl p-4 flex items-start gap-3">
                            <EyeOff className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                            <div>
                                <p className="text-sm font-bold text-amber-800 dark:text-amber-400">Section is Hidden</p>
                                <p className="text-xs text-amber-700/80 dark:text-amber-500/80 mt-0.5">This section will not be visible on the live website regardless of your edits below.</p>
                            </div>
                        </div>
                    )}

                    <div className="grid gap-6">
                        {Object.entries(formData).filter(([key]) => key !== 'is_section_visible').map(([key, value]) => (
                            <div key={key} className="flex flex-col gap-2.5">
                                <Label htmlFor={key} className="capitalize text-slate-700 dark:text-slate-300 font-semibold tracking-tight">
                                    {key.replace(/_/g, ' ')}
                                </Label>
                                {isImageField(key) ? (
                                    <ImagePicker 
                                        value={String(value)}
                                        onChange={(url: string) => handleFieldChange(key, url)}
                                    />
                                ) : isLongText(key, String(value)) ? (
                                    <Textarea 
                                        id={key}
                                        value={String(value)}
                                        onChange={(e) => handleFieldChange(key, e.target.value)}
                                        rows={4}
                                        className="resize-none focus-visible:ring-indigo-500"
                                    />
                                ) : (
                                    <Input 
                                        id={key}
                                        value={String(value)}
                                        onChange={(e) => handleFieldChange(key, e.target.value)}
                                        className="focus-visible:ring-indigo-500"
                                    />
                                )}
                            </div>
                        ))}
                    </div>
                </CardContent>
            </Card>

            <div className="flex justify-end sticky bottom-6 z-30">
                <Button 
                    size="lg" 
                    onClick={handleSave} 
                    disabled={saving}
                    className="shadow-xl shadow-indigo-600/20 bg-indigo-600 hover:bg-indigo-700 text-white gap-2 px-8 py-6 h-auto rounded-2xl"
                >
                    {saving ? 'Saving Changes...' : (
                        <>
                            <Save className="w-5 h-5" />
                            Save Live Changes
                        </>
                    )}
                </Button>
            </div>
        </div>
    )
}
